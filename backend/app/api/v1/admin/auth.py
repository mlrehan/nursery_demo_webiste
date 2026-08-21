import uuid
from datetime import timedelta
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.config import settings
from app.core.security import verify_password, create_access_token, get_password_hash
from app.db.session import get_db
from app.models.user import User
from app.models.rbac import Role, Permission
from app.schemas.auth import (
    LoginPayload, Token, UserRead, UserCreate, UserUpdate,
    RoleSimple, RoleRead, PermissionRead, RolePermissionsUpdatePayload
)
from app.auth.deps import get_current_user, require_permission, require_role

router = APIRouter()

@router.post("/login", response_model=Token)
async def login(payload: LoginPayload, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(User)
        .options(selectinload(User.role_rel).selectinload(Role.permissions))
        .where(User.email == payload.email.lower())
    )
    user = result.scalar_one_or_none()
    
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Account is disabled")

    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    token = create_access_token(subject=str(user.id), expires_delta=access_token_expires)
    
    role_info = RoleSimple(
        id=user.role_rel.id if user.role_rel else uuid.uuid4(),
        name=user.role_rel.name if user.role_rel else "guardian",
        display_name=user.role_rel.display_name if user.role_rel else "Guardian"
    )

    permissions_list = user.permissions_list
    if user.role_rel and user.role_rel.name == "platform_admin":
        # Ensure all permissions are reflected for platform_admin
        all_perms_res = await db.execute(select(Permission))
        permissions_list = [p.name for p in all_perms_res.scalars().all()]

    return Token(
        access_token=token,
        token_type="bearer",
        user_id=str(user.id),
        full_name=user.full_name,
        email=user.email,
        role=role_info,
        permissions=permissions_list
    )

@router.get("/me", response_model=UserRead)
async def get_current_user_profile(current_user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    role_info = RoleSimple(
        id=current_user.role_rel.id if current_user.role_rel else uuid.uuid4(),
        name=current_user.role_rel.name if current_user.role_rel else "guardian",
        display_name=current_user.role_rel.display_name if current_user.role_rel else "Guardian"
    )

    permissions_list = current_user.permissions_list
    if current_user.role_rel and current_user.role_rel.name == "platform_admin":
        all_perms_res = await db.execute(select(Permission))
        permissions_list = [p.name for p in all_perms_res.scalars().all()]

    return UserRead(
        id=current_user.id,
        email=current_user.email,
        full_name=current_user.full_name,
        phone=current_user.phone or "",
        avatar_url=current_user.avatar_url or "",
        role=role_info,
        permissions=permissions_list,
        profile_details=current_user.profile_details or {},
        is_active=current_user.is_active
    )

# -------------------------------------------------------------
# User Management Endpoints (Admin Controlled)
# -------------------------------------------------------------
@router.get("/users", response_model=List[UserRead], dependencies=[Depends(require_permission("users.view"))])
async def list_users(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(User)
        .options(selectinload(User.role_rel).selectinload(Role.permissions))
        .order_by(User.created_at.desc())
    )
    users = result.scalars().all()
    out = []
    for u in users:
        role_info = RoleSimple(
            id=u.role_rel.id if u.role_rel else uuid.uuid4(),
            name=u.role_rel.name if u.role_rel else "guardian",
            display_name=u.role_rel.display_name if u.role_rel else "Guardian"
        )
        out.append(UserRead(
            id=u.id,
            email=u.email,
            full_name=u.full_name,
            phone=u.phone or "",
            avatar_url=u.avatar_url or "",
            role=role_info,
            permissions=u.permissions_list,
            profile_details=u.profile_details or {},
            is_active=u.is_active
        ))
    return out

@router.post("/users", response_model=UserRead, dependencies=[Depends(require_permission("users.create"))])
async def create_user(payload: UserCreate, db: AsyncSession = Depends(get_db)):
    existing = await db.execute(select(User).where(User.email == payload.email.lower()))
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="User with this email already exists")
    
    role_res = await db.execute(select(Role).where(Role.name == payload.role_name))
    role_obj = role_res.scalar_one_or_none()
    if not role_obj:
        raise HTTPException(status_code=404, detail=f"Role '{payload.role_name}' not found")

    new_user = User(
        email=payload.email.lower(),
        hashed_password=get_password_hash(payload.password),
        full_name=payload.full_name,
        role_id=role_obj.id,
        role_name=role_obj.name,
        phone=payload.phone or "",
        avatar_url=payload.avatar_url or "",
        profile_details=payload.profile_details or {},
        is_active=True
    )
    db.add(new_user)
    await db.commit()
    await db.refresh(new_user)

    return UserRead(
        id=new_user.id,
        email=new_user.email,
        full_name=new_user.full_name,
        phone=new_user.phone or "",
        avatar_url=new_user.avatar_url or "",
        role=RoleSimple(id=role_obj.id, name=role_obj.name, display_name=role_obj.display_name),
        permissions=[p.name for p in role_obj.permissions] if role_obj.permissions else [],
        profile_details=new_user.profile_details or {},
        is_active=new_user.is_active
    )

@router.put("/users/{user_id}", response_model=UserRead, dependencies=[Depends(require_permission("users.edit"))])
async def update_user(user_id: uuid.UUID, payload: UserUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(User)
        .options(selectinload(User.role_rel).selectinload(Role.permissions))
        .where(User.id == user_id)
    )
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    if payload.full_name is not None:
        user.full_name = payload.full_name
    if payload.email is not None:
        user.email = payload.email.lower()
    if payload.phone is not None:
        user.phone = payload.phone
    if payload.avatar_url is not None:
        user.avatar_url = payload.avatar_url
    if payload.is_active is not None:
        user.is_active = payload.is_active
    if payload.profile_details is not None:
        user.profile_details = payload.profile_details
    if payload.password:
        user.hashed_password = get_password_hash(payload.password)
    
    if payload.role_name:
        role_res = await db.execute(select(Role).where(Role.name == payload.role_name))
        role_obj = role_res.scalar_one_or_none()
        if role_obj:
            user.role_id = role_obj.id
            user.role_name = role_obj.name

    await db.commit()
    await db.refresh(user)

    return UserRead(
        id=user.id,
        email=user.email,
        full_name=user.full_name,
        phone=user.phone or "",
        avatar_url=user.avatar_url or "",
        role=RoleSimple(
            id=user.role_rel.id if user.role_rel else uuid.uuid4(),
            name=user.role_rel.name if user.role_rel else "guardian",
            display_name=user.role_rel.display_name if user.role_rel else "Guardian"
        ),
        permissions=user.permissions_list,
        profile_details=user.profile_details or {},
        is_active=user.is_active
    )

@router.delete("/users/{user_id}", dependencies=[Depends(require_permission("users.delete"))])
async def delete_user(user_id: uuid.UUID, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    await db.delete(user)
    await db.commit()
    return {"message": "User deleted successfully", "id": str(user_id)}
