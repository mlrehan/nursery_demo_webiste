import uuid
from typing import Optional, List, Dict, Any
from pydantic import BaseModel

class RoomBase(BaseModel):
    room_code: str
    name: str
    age_group: str
    short_description: str
    full_description: str
    accent_color: str = "#159EAA"
    badge_bg: str = "bg-[#DDF4F2] text-[#087681]"
    bg_light: str = "bg-[#F4FBFA]"
    border_color: str = "border-[#DDF4F2]"
    image_url: str = ""
    key_features: List[Any] = []
    daily_rhythm: List[Dict[str, Any]] = []
    ratio: str = "1:3"
    capacity: str = "12 children"
    settling_approach: str = ""
    sort_order: int = 0
    is_active: bool = True

class RoomCreate(RoomBase):
    pass

class RoomUpdate(RoomBase):
    pass

class RoomRead(RoomBase):
    id: uuid.UUID
    class Config:
        from_attributes = True

class FacilityBase(BaseModel):
    facility_code: str
    title: str
    tagline: str = ""
    description: str
    icon_name: str = "Sparkles"
    image_url: str = ""
    highlights: List[str] = []
    sort_order: int = 0
    is_active: bool = True

class FacilityCreate(FacilityBase):
    pass

class FacilityUpdate(FacilityBase):
    pass

class FacilityRead(FacilityBase):
    id: uuid.UUID
    class Config:
        from_attributes = True

class EYFSAreaBase(BaseModel):
    code: str
    title: str
    category: str = "Prime Area"
    description: str
    examples: List[str] = []
    icon_name: str = "Sparkles"
    color: str = "#159EAA"
    sort_order: int = 0
    is_active: bool = True

class EYFSAreaRead(EYFSAreaBase):
    id: uuid.UUID
    class Config:
        from_attributes = True

class DailyRoutineStepBase(BaseModel):
    time_window: str
    title: str
    description: str
    icon_name: str = "Clock"
    room_stage: str = "all"
    sort_order: int = 0
    is_active: bool = True

class DailyRoutineStepCreate(DailyRoutineStepBase):
    pass

class DailyRoutineStepUpdate(BaseModel):
    time_window: Optional[str] = None
    title: Optional[str] = None
    description: Optional[str] = None
    icon_name: Optional[str] = None
    room_stage: Optional[str] = None
    sort_order: Optional[int] = None
    is_active: Optional[bool] = None

class DailyRoutineStepRead(DailyRoutineStepBase):
    id: uuid.UUID
    class Config:
        from_attributes = True

class SafeguardingPillarBase(BaseModel):
    title: str
    description: str
    icon_name: str = "ShieldCheck"
    highlights: List[str] = []
    sort_order: int = 0
    is_active: bool = True

class SafeguardingPillarRead(SafeguardingPillarBase):
    id: uuid.UUID
    class Config:
        from_attributes = True

class TeamMemberRoleBase(BaseModel):
    role_title: str
    category: str = "Care & Learning"
    qualification_focus: str = ""
    responsibilities: List[str] = []
    philosophy: str = ""
    sort_order: int = 0
    is_active: bool = True

class TeamMemberRoleRead(TeamMemberRoleBase):
    id: uuid.UUID
    class Config:
        from_attributes = True

class TestimonialBase(BaseModel):
    parent_quote: str
    child_stage: str = "Toddlers Parent"
    family_note: str = "Attending 2 years"
    location: str = "London"
    rating: int = 5
    sort_order: int = 0
    is_active: bool = True

class TestimonialCreate(TestimonialBase):
    pass

class TestimonialRead(TestimonialBase):
    id: uuid.UUID
    class Config:
        from_attributes = True

class FAQBase(BaseModel):
    category: str = "general"
    question: str
    answer: str
    sort_order: int = 0
    is_active: bool = True

class FAQCreate(FAQBase):
    pass

class FAQRead(FAQBase):
    id: uuid.UUID
    class Config:
        from_attributes = True

class NewsPostBase(BaseModel):
    title: str
    slug: str
    excerpt: str
    content: str = ""
    tag: str = "Learning"
    read_time: str = "3 min read"
    image_url: str = ""
    publish_date: str = "Recent"
    is_published: bool = True
    sort_order: int = 0

class NewsPostCreate(NewsPostBase):
    pass

class NewsPostRead(NewsPostBase):
    id: uuid.UUID
    class Config:
        from_attributes = True

class PolicyBase(BaseModel):
    title: str
    category: str = "Child Welfare"
    description: str
    last_reviewed: str = "2026/2027 Academic Year"
    pdf_url: str = ""
    sort_order: int = 0
    is_active: bool = True

class PolicyCreate(PolicyBase):
    pass

class PolicyRead(PolicyBase):
    id: uuid.UUID
    class Config:
        from_attributes = True

class MediaItemRead(BaseModel):
    id: uuid.UUID
    filename: str
    original_name: str
    url: str
    mime_type: str
    file_size_bytes: int
    alt_text: str
    title: str
    category: str
    class Config:
        from_attributes = True

class GalleryItemBase(BaseModel):
    media_id: Optional[uuid.UUID] = None
    image_url: str = ""
    title: str = ""
    caption: str = ""
    alt_text: str = ""
    category: str = "spaces"
    sort_order: int = 0
    is_visible: bool = True
    is_published: bool = True

class GalleryItemCreate(GalleryItemBase):
    pass

class GalleryItemUpdate(BaseModel):
    media_id: Optional[uuid.UUID] = None
    image_url: Optional[str] = None
    title: Optional[str] = None
    caption: Optional[str] = None
    alt_text: Optional[str] = None
    category: Optional[str] = None
    sort_order: Optional[int] = None
    is_visible: Optional[bool] = None
    is_published: Optional[bool] = None

class GalleryItemRead(GalleryItemBase):
    id: uuid.UUID
    class Config:
        from_attributes = True

class FeeFundingItemBase(BaseModel):
    title: str
    subtitle: str = ""
    description: str = ""
    item_type: str = "funding"
    badge_text: str = ""
    icon_name: str = "Sparkles"
    pricing_details: str = ""
    cta_label: str = ""
    cta_url: str = ""
    features_list: List[str] = []
    sort_order: int = 0
    is_visible: bool = True
    is_published: bool = True

class FeeFundingItemCreate(FeeFundingItemBase):
    pass

class FeeFundingItemUpdate(BaseModel):
    title: Optional[str] = None
    subtitle: Optional[str] = None
    description: Optional[str] = None
    item_type: Optional[str] = None
    badge_text: Optional[str] = None
    icon_name: Optional[str] = None
    pricing_details: Optional[str] = None
    cta_label: Optional[str] = None
    cta_url: Optional[str] = None
    features_list: Optional[List[str]] = None
    sort_order: Optional[int] = None
    is_visible: Optional[bool] = None
    is_published: Optional[bool] = None

class FeeFundingItemRead(FeeFundingItemBase):
    id: uuid.UUID
    class Config:
        from_attributes = True
