from fastapi import APIRouter,status
from fastapi.responses import JSONResponse


from src.prompts.service import PromptService

prompt_router = APIRouter()
prompt_service = PromptService()

@prompt_router.post("/", status_code=status.HTTP_200_OK)
async def send_prompt(prompt:str):
    valid_prompt = await prompt_service.prompt_parser(prompt)
    
    if valid_prompt:
       return {"query": prompt}
   
    return JSONResponse(content={"message":"invalid data, failed to send prompt"}, status_code= status.HTTP_400_BAD_REQUEST)
    