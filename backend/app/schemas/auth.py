import uuid
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, EmailStr

class RoleSimple(BaseModel):
    id: uuid.UUID
    name: str
    display_name: str

    class Config:
        from_attributes = True

class PermissionRead(BaseModel):
    id: uuid.UUID
    name: str
    display_name: str
    category: str
    description: str

    class Config:
        from_attributes = True

class RoleRead(BaseModel):
    id: uuid.UUID
    name: str
    display_name: str
    description: str
    is_system: bool
    permissions: List[PermissionRead] = []

    class Config:
        from_attributes = True

class RoleUpdate(BaseModel):
    display_name: Optional[str] = None
    description: Optional[str] = None
    permission_ids: Optional[List[uuid.UUID]] = None

class RolePermissionsUpdatePayload(BaseModel):
    permission_names: List[str]

class UserRead(BaseModel):
    id: uuid.UUID
    email: EmailStr
    full_name: str
    phone: str = ""
    avatar_url: str = ""
    role: RoleSimple
    permissions: List[str] = []
    profile_details: Dict[str, Any] = {}
    is_active: bool

    class Config:
        from_attributes = True

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    role_name: str = "guardian" # platform_admin, guardian, tutor
    phone: Optional[str] = ""
    avatar_url: Optional[str] = ""
    profile_details: Optional[Dict[str, Any]] = None

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    email: Optional[EmailStr] = None
    password: Optional[str] = None
    role_name: Optional[str] = None
    phone: Optional[str] = None
    avatar_url: Optional[str] = None
    is_active: Optional[bool] = None
    profile_details: Optional[Dict[str, Any]] = None

class LoginPayload(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: str
    full_name: str
    email: str
    role: RoleSimple
    permissions: List[str]
