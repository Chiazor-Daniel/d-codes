from fastapi import FastAPI
from fastapi.responses import JSONResponse
from src.db.main import init_db
from src.core.middleware import register_middleware
from src.users.routes import auth_router
from contextlib import asynccontextmanager
from src.prompts.routes import prompt_router
from src.youtube_data.routes import yt_router


@asynccontextmanager
async def life_span(app:FastAPI):
    print(f"server is starting")
    await init_db()
    yield
    print(f"server has been stopped")


version ='v1'

app = FastAPI(
    title='VidSolve App',
    description="A RestAPI service for an AI video generation app ",
    version= version
)

register_middleware(app)

@app.post('/')
async def test():
   return {"message":"auth route is working"}
    


app.include_router(auth_router, prefix=f"/api/{version}/auth", tags=["Auth" ])
app.include_router(prompt_router, prefix=f"/api/{version}/prompt", tags=["Promt" ])
app.include_router(yt_router, prefix=f"/api/{version}/yt", tags=["YT" ])
