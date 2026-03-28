from typing import List
from fastapi import BackgroundTasks, Query,  APIRouter, Depends
from sqlmodel import select
from src.db.models import Video
from src.youtube_data.schema import VideoResponseModel
from src.core.config import Config
from .service import YouTubeService
from src.db.main import get_session
from sqlmodel.ext.asyncio.session import AsyncSession
from fastapi.exceptions import HTTPException
from fastapi.responses import JSONResponse
from datetime import timedelta,datetime
from src.core.dependencies import get_current_user, RoleChecker
from sqlalchemy.orm import selectinload


yt_router = APIRouter()
yt_service = YouTubeService(api_key=Config.YT_API_KEY)


from fastapi.concurrency import run_in_threadpool
from src.db.models import Video, Comment

@yt_router.post("/fetch")
async def fetch_youtube_data(
    q: str = Query(...), 
    session: AsyncSession = Depends(get_session)
):
    # 1. Fetch data in a separate thread (Safe for blocking I/O)
    raw_results = await run_in_threadpool(yt_service.fetch_raw_data, q)

    # 2. Process and save in the Async loop (Safe for AsyncSession)
    for entry in raw_results:
        # Check for duplicates
        existing = await session.exec(select(Video).where(Video.yt_video_id == entry['video']['yt_video_id']))
        if existing.first():
            continue

        # Create Video
        new_video = Video(**entry['video'])
        session.add(new_video)
        await session.flush() # Gets the UUID

        # Create Comments
        for c_data in entry['comments']:
            new_comment = Comment(**c_data, video_id=new_video.uid)
            session.add(new_comment)

    await session.commit()
    return {"message": f"Pipeline complete for query: {q}"}


@yt_router.get("/videos", response_model=List[VideoResponseModel])
async def get_all_videos(session: AsyncSession = Depends(get_session)):
    """
    Returns all stored videos. 
    We use selectinload to fetch comments asynchronously.
    """
    # selectinload tells SQLAlchemy: "Go get the comments too!"
    statement = select(Video).options(selectinload(Video.comments))
    result = await session.exec(statement)
    videos = result.all()
    
    return videos