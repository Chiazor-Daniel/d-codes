from datetime import datetime
from typing import List, Optional
import uuid

from pydantic import BaseModel

from src.db.models import Video

class CommentResponseModel(BaseModel):
    text: str
    author: str
   

class VideoResponseModel(BaseModel):
    uid: uuid.UUID
    yt_video_id: str 
    title: str
    description: Optional[str]
    thumbnail_url: str
    view_count: int = 0
    like_count: int = 0
    transcript: Optional[str]
    comments: List[CommentResponseModel] =[]

class Config:
    from_attributes = True