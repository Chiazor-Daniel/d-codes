from typing import List,Optional
from sqlmodel import Relationship, SQLModel, Field, Column
import sqlalchemy.dialects.postgresql as pg
import uuid
from datetime import datetime



class User(SQLModel, table=True):
    __tablename__ = 'users'
        
    uid: uuid.UUID = Field(
        sa_column=Column(
            pg.UUID,
            nullable =False,
            primary_key=True,
            default = uuid.uuid4
        )
    )
    username: str = Field(sa_column=Column(pg.VARCHAR, unique=True, nullable=False))
    email: str = Field(sa_column=Column(pg.VARCHAR, unique=True, nullable=False, index=True))
    first_name: str
    last_name: str
    role : str = Field(sa_column=Column(
        pg.VARCHAR, nullable=False, server_default ="user"
    ))
    is_verified : bool = False
    password_hash: str = Field(exclude=True)
    created_at: datetime = Field(sa_column= Column(pg.TIMESTAMP, default=datetime.now))
    updated_at: datetime = Field(sa_column= Column(pg.TIMESTAMP, default=datetime.now))
    # products: List["Product"] = Relationship(back_populates="user", sa_relationship_kwargs={"lazy":"selectin"})
    
    
    def __repr__(self):
        return f"<User {self.username}>"
    

class Video(SQLModel, table=True):
    __tablename__ = 'videos'

    uid: uuid.UUID = Field(
        sa_column=Column(pg.UUID, primary_key=True, default=uuid.uuid4)
    )
    yt_video_id: str = Field(sa_column=Column(pg.VARCHAR, unique=True, index=True))
    title: str
    description: Optional[str]
    thumbnail_url: str
    view_count: int = 0
    like_count: int = 0
    transcript: Optional[str] = Field(sa_column=Column(pg.TEXT))
    created_at: datetime = Field(sa_column=Column(pg.TIMESTAMP, default=datetime.now))
    
    comments: List["Comment"] = Relationship(back_populates="video")

class Comment(SQLModel, table=True):
    __tablename__ = 'comments'

    uid: uuid.UUID = Field(
        sa_column=Column(pg.UUID, primary_key=True, default=uuid.uuid4)
    )
    text: str = Field(sa_column=Column(pg.TEXT))
    author: str
    video_id: uuid.UUID = Field(foreign_key="videos.uid")
    video: "Video" = Relationship(back_populates="comments")