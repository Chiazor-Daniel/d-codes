from typing import List
import uuid
from fastapi import BackgroundTasks, status, APIRouter, Depends
from src.core.dependencies import RefreshTokenBearer, AccessTokenBearer, get_current_user, RoleChecker
from src.core.utils import create_url_safe_token, decode_url_safe_token, generate_password_hash, verify_password, create_access_token, decode_token
from src.core.config import Config
from src.core.mail import create_message, safe_send
from .schemas import (
    EmailModel,
    PasswordResetConfirmModel,
    PasswordResetRequestModel,
    UserCreateModel,
    UserLoginModel,
    UserModel,
    GoogleLoginModel,
)
from google.oauth2 import id_token
from google.auth.transport import requests
from .service import UserService
from src.db.main import get_session
from sqlmodel.ext.asyncio.session import AsyncSession
from fastapi.exceptions import HTTPException
from fastapi.responses import JSONResponse
from datetime import timedelta, datetime
from src.core.redis import add_jti_to_blocklist



auth_router = APIRouter()
user_service = UserService()
role_checker = RoleChecker(['Admin'])


REFRESH_TOKEN_EXPIRY =2

@auth_router.post('/send_mail')
async def send_mail(emails:EmailModel):
    mails = emails.addresses
    message = emails.message
    
    html =f" <h1>Welcome to vidSolve</h1> <p> {message}</p>"
    subject ="welcome to our app"
    
    message = create_message(recipients=mails ,subject=subject, body=html)

    success = await safe_send(message)

    if success:
        return {"message":"Email sent successfully"}
    return JSONResponse(content={"message":"Failed to send email"}, status_code=status.HTTP_500_INTERNAL_SERVER_ERROR)
    

@auth_router.post("/signup", status_code=status.HTTP_201_CREATED)
async def create_user(user_data: UserCreateModel,bg_tasks:BackgroundTasks, session: AsyncSession = Depends(get_session)):
    email = user_data.email
    user_name = user_data.username
    
    user_exists = await user_service.user_exists(email,user_name, session)
    
    if user_exists:
        raise HTTPException(status_code= status.HTTP_403_FORBIDDEN, detail="user with this email/username exists")
    
    new_user =  await user_service.create_user(user_data, session)
    
    token= create_url_safe_token({"email":email})
    
    link = f"http://{Config.DOMAIN}/api/v1/auth/verify/{token}"

    html= f"""
    <h1>Verify your Email</h1>
    <p>Please click this <a href="{link}">link</a> to verify your email </p>
    """
    emails =[email] 
    subject = "verify your email"

    message = create_message(recipients=emails, subject=subject, body=html)

    # Use safe_send in background so failures are logged and won't raise
    bg_tasks.add_task(safe_send, message)

    return {
        "message": "Account Created! Check email to verify your account",
        "user": new_user
    }
    
    
@auth_router.get('/verify/{token}')
async def verify_user_account(token:str, session: AsyncSession = Depends(get_session)):
    
    token_data = decode_url_safe_token(token)
    
    user_email = token_data.get('email')
    
    if user_email:
        user = await user_service.get_user_by_email(user_email, session)
        
        if not user:
            raise HTTPException(status_code= status.HTTP_404_NOT_FOUND, detail="user with this email exists")


        await user_service.update_user(user,{"is_verified" : True}, session)
    
        return JSONResponse(
            content={
                "message":"Account verified successfully"
            },
            status_code= status.HTTP_200_OK,
        )
        
    return JSONResponse(
            content={
                "message":"error occured during verification"
            },
            status_code= status.HTTP_500_INTERNAL_SERVER_ERROR,
        )

    

@auth_router.post("/google")
async def google_login(login_data:GoogleLoginModel, session: AsyncSession = Depends(get_session)):
    token = login_data.id_token
    try:
        id_info = id_token.verify_oauth2_token(
            token, requests.Request(), Config.GOOGLE_CLIENT_ID, clock_skew_in_seconds=10
        )
        email = id_info.get("email")
        first_name = id_info.get("given_name", "User")
        last_name = id_info.get("family_name", "")
        
        if not email:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="No email provided by Google")
            
        user = await user_service.get_user_by_email(email, session)
        
        if not user:
            random_suffix = str(uuid.uuid4())[:4]
            username = f"us_{random_suffix}"
            random_password = str(uuid.uuid4())[:6]
            
            user_data = UserCreateModel(
                first_name=first_name[:25],
                last_name=last_name[:25],
                username=username,
                email=email,
                password_hash=random_password
            )
            # Service layer creates the user and hashes the password
            user = await user_service.create_user(user_data, session)
            await user_service.update_user(user, {"is_verified": True}, session)
            
        access_token = create_access_token(
            user_data={
                'email' : user.email,
                'user_uid' : str(user.uid),
                'role': user.role,
            }
        )
        refresh_token = create_access_token(
            user_data={
                'email' : user.email,
                'user_uid' : str(user.uid)
            },
            refresh= True,
            expiry= timedelta(days=REFRESH_TOKEN_EXPIRY)
        )
            
        return JSONResponse(
            content={
                "message": "Google Login successful",
                "access_token": access_token,
                "refresh_token": refresh_token,
                "user":{
                    "email": user.email,
                    "username": user.username,
                    "uid": str(user.uid),
                }
            }
        )
    except ValueError:
        raise HTTPException(status_code= status.HTTP_401_UNAUTHORIZED, detail="Invalid Google token")

@auth_router.post("/login")
async def user_login(login_data:UserLoginModel, session: AsyncSession = Depends(get_session)):
    email = login_data.email
    password = login_data.password_hash
    
    user= await user_service.get_user_by_email(email,session)
    
    
    if user is not None:
        password_valid = verify_password(password, user.password_hash)
        
        if password_valid:
            access_token = create_access_token(
                user_data={
                    'email' : user.email,
                    'user_uid' : str(user.uid),
                    'role': user.role,
        })
        
        refresh_token = create_access_token(
            user_data={
                'email' : user.email,
                'user_uid' : str(user.uid)
            },
            refresh= True,
            expiry= timedelta(days=REFRESH_TOKEN_EXPIRY)
        )
            
        return JSONResponse(
            content={
                "message": "Login succesful",
                "access_token": access_token,
                "refresh_token": refresh_token,
                "user":{
                    "email": user.email,
                    "username": user.username,
                    "uid": str(user.uid),
                }
            }
        )
    raise HTTPException(status_code= status.HTTP_401_UNAUTHORIZED, detail="invalid email or password")
   
@auth_router.get('/refresh_token')
async def get_new_access_token(token_details:dict = Depends(RefreshTokenBearer())):
    expiry_timestamp = token_details["exp"]
    
    if datetime.fromtimestamp(expiry_timestamp) > datetime.now():
        new_access_token = create_access_token(
            user_data = token_details['user']
        )
        
        return JSONResponse(content={
            
            "access_token": new_access_token
        })
   
    raise HTTPException(status_code= status.HTTP_400_BAD_REQUEST, detail=" User has provided an invalid or expired token")


@auth_router.get('/me')
async def get_current_user(user= Depends(get_current_user),_:bool = Depends(role_checker)):
    return user
    


@auth_router.get('/logout')
async def revoke_token(token_details: dict = Depends(AccessTokenBearer())):
    jti = token_details['jti']
    
    await add_jti_to_blocklist(jti)
   
    return JSONResponse(   
        content={
            "message":"Logged Out Sucssfully"
        },
        status_code= status.HTTP_200_OK
    )
    
    
    
    
@auth_router.post('/password-reset-request')
async def password_reset_request(email_data:PasswordResetRequestModel):
    email = email_data.email
    
    token= create_url_safe_token({"email":email})
    
    link = f"http://{Config.DOMAIN}/api/v1/auth/password-reset-confirm/{token}"
    
    html_message = f"""
    <h1>Reset your Password</h1>
    <p>Please click this <a href="{link}">link</a> to reset your password </p>
    """
    message = create_message(
        recipients=[email],
        subject="reset your password",
        body=html_message
    )
    
    success = await safe_send(message)

    if success:
        return JSONResponse(
            content ={
                "message":"please check your email to reset your password"
            },
            status_code= status.HTTP_200_OK,
        )

    return JSONResponse(
        content={"message":"Failed to send password reset email"},
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
    )
    
@auth_router.post('/password-reset-confirm/{token}')
async def reset_account_password(token:str, passwords:PasswordResetConfirmModel, session: AsyncSession = Depends(get_session)):
    
    new_password = passwords.new_password 
    confirm_new_password= passwords.confirm_new_password
    
    
    if new_password != confirm_new_password:
        raise HTTPException(
            detail="Passwords do not match",
            status_code=status.HTTP_400_BAD_REQUEST
        )
        
    token_data = decode_url_safe_token(token)
    
    user_email = token_data.get('email')
    
    if user_email:
        user = await user_service.get_user_by_email(user_email, session)
        
        if not user:
            raise HTTPException(
            detail="User not Found",
            status_code=status.HTTP_404_NOT_FOUND
        )

        password_hash = generate_password_hash(new_password)
        await user_service.update_user(user,{"password_hash" : password_hash }, session)
    
        return JSONResponse(
            content={
                "message":"Password reset Successfully"
            },
            status_code= status.HTTP_200_OK,
        )
        
    return JSONResponse(
            content={
                "message":"error occured during password reset"
            },
            status_code= status.HTTP_500_INTERNAL_SERVER_ERROR,
        )
    
@auth_router.delete("/delete_user_account/{user_email}")
async def delete_user(user_email:str, session: AsyncSession = Depends(get_session)):
    
    deleted_user = await user_service.delete_user(user_email, session)
    
    if deleted_user is not None:
        return JSONResponse(
            content={
                "message":f"{user_email} has succesfully been deleted"
            },status_code=status.HTTP_202_ACCEPTED
          
        )
    else:
        raise HTTPException(
            detail="User not Found",
            status_code=status.HTTP_404_NOT_FOUND
        )