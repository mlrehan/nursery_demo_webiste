import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.db.session import get_db
from app.models.rbac import Role, Permission
from app.schemas.auth import RoleRead, PermissionRead, RolePermissionsUpdatePayload
from app.auth.deps import require_permission

router = APIRouter()

@router.get("/roles", response_model=List[RoleRead], dependencies=[Depends(require_permission("roles.view"))])
async def list_roles(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Role)
        .options(selectinload(Role.permissions))
        .order_by(Role.name)
    )
    return result.scalars().all()

@router.get("/permissions", response_model=List[PermissionRead], dependencies=[Depends(require_permission("roles.view"))])
async def list_permissions(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Permission)
        .order_by(Permission.category, Permission.name)
    )
    return result.scalars().all()

@router.put("/roles/{role_id}/permissions", response_model=RoleRead, dependencies=[Depends(require_permission("roles.edit"))])
async def update_role_permissions(
    role_id: uuid.UUID,
    payload: RolePermissionsUpdatePayload,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Role)
        .options(selectinload(Role.permissions))
        .where(Role.id == role_id)
    )
    role = result.scalar_one_or_none()
    if not role:
        raise HTTPException(status_code=404, detail="Role not found")
    
    # Platform Admin role permissions cannot be stripped
    if role.name == "platform_admin":
        raise HTTPException(status_code=400, detail="Cannot alter Platform Admin core permissions")

    # Fetch corresponding permissions by name
    perms_res = await db.execute(
        select(Permission).where(Permission.name.in_(payload.permission_names))
    )
    matched_perms = perms_res.scalars().all()
    
    role.permissions = matched_perms
    await db.commit()
    await db.refresh(role)
    
    return role
