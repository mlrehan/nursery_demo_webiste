import uuid
from typing import Optional
from datetime import datetime
from pydantic import BaseModel

class AnnouncementBase(BaseModel):
    title: str = "Nursery Announcement"
    message: str
    badge_text: str = "London Day Nursery"
    link_url: str = ""
    link_label: str = "Learn More"
    is_external: bool = False
    bg_color: str = "#FFF4CF"
    text_color: str = "#263638"
    icon_name: str = "Sparkles"
    is_dismissible: bool = True
    is_active: bool = True
    priority: int = 1
    version: int = 1
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None

class AnnouncementCreate(AnnouncementBase):
    pass

class AnnouncementUpdate(BaseModel):
    title: Optional[str] = None
    message: Optional[str] = None
    badge_text: Optional[str] = None
    link_url: Optional[str] = None
    link_label: Optional[str] = None
    is_external: Optional[bool] = None
    bg_color: Optional[str] = None
    text_color: Optional[str] = None
    icon_name: Optional[str] = None
    is_dismissible: Optional[bool] = None
    is_active: Optional[bool] = None
    priority: Optional[int] = None
    version: Optional[int] = None
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None

class AnnouncementRead(AnnouncementBase):
    id: uuid.UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
