import uuid
from typing import Optional, Dict, Any, List
from pydantic import BaseModel

class PageSectionBase(BaseModel):
    section_key: str
    section_type: str
    variant: str = "default"
    title: Optional[str] = None
    subtitle: Optional[str] = None
    badge: Optional[str] = None
    content: Dict[str, Any] = {}
    items: List[Dict[str, Any]] = []
    cta: Dict[str, Any] = {}
    settings: Dict[str, Any] = {}
    status: str = "published"
    sort_order: int = 0
    is_visible: bool = True

class PageSectionCreate(PageSectionBase):
    page_id: uuid.UUID

class PageSectionUpdate(BaseModel):
    section_type: Optional[str] = None
    variant: Optional[str] = None
    title: Optional[str] = None
    subtitle: Optional[str] = None
    badge: Optional[str] = None
    content: Optional[Dict[str, Any]] = None
    items: Optional[List[Dict[str, Any]]] = None
    cta: Optional[Dict[str, Any]] = None
    settings: Optional[Dict[str, Any]] = None
    status: Optional[str] = None
    sort_order: Optional[int] = None
    is_visible: Optional[bool] = None

class PageSectionRead(PageSectionBase):
    id: uuid.UUID
    page_id: uuid.UUID

    class Config:
        from_attributes = True

class PageRead(BaseModel):
    id: uuid.UUID
    title: str
    slug: str
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    is_published: bool
    sections: List[PageSectionRead] = []

    class Config:
        from_attributes = True
