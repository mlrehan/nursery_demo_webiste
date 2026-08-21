import uuid
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, EmailStr
from datetime import datetime

class EnquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = ""
    enquiry_type: str = "General Enquiry"
    child_age: Optional[str] = ""
    message: str

class EnquiryRead(EnquiryCreate):
    id: uuid.UUID
    status: str
    notes: str
    created_at: datetime
    class Config:
        from_attributes = True

class TourRequestCreate(BaseModel):
    parent_name: str
    email: EmailStr
    phone: str
    child_age: Optional[str] = ""
    child_stage: str = "Babies (3–18m)"
    preferred_date: str
    preferred_time: str = "Morning (09:30 – 10:30)"
    notes: Optional[str] = ""

class TourRequestRead(TourRequestCreate):
    id: uuid.UUID
    status: str
    created_at: datetime
    class Config:
        from_attributes = True

class RegistrationRequestCreate(BaseModel):
    parent_name: str
    email: EmailStr
    phone: str
    postcode: Optional[str] = ""
    child_first_name: str
    child_dob_or_age: str
    desired_start_date: str
    days_needed: List[str] = []
    care_pattern: str = "Full Day"
    funding_interest: bool = False
    message: Optional[str] = ""

class RegistrationRequestRead(RegistrationRequestCreate):
    id: uuid.UUID
    status: str
    created_at: datetime
    class Config:
        from_attributes = True

class FullSiteAggregate(BaseModel):
    settings: Dict[str, Any] = {}
    theme: Dict[str, Any] = {}
    navigation: List[Any] = []
    page: Optional[Any] = None
    rooms: List[Any] = []
    facilities: List[Any] = []
    eyfs: List[Any] = []
    routines: List[Any] = []
    safeguarding: List[Any] = []
    team_roles: List[Any] = []
    testimonials: List[Any] = []
    faqs: List[Any] = []
    news: List[Any] = []
    policies: List[Any] = []
    gallery: List[Any] = []
