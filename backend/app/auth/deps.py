import uuid
from typing import Optional, List, Callable
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.security import decode_token
from app.db.session import get_db
from app.models.user import User
from app.models.rbac import Role, Permission

security_bearer = HTTPBearer(auto_error=False)

async def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(security_bearer),
    db: AsyncSession = Depends(get_db)
) -> User:
    if not credentials or not credentials.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication credentials were not provided",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    token = credentials.credentials
    payload = decode_token(token)
    if not payload or "sub" not in payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired access token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    user_id_str = payload["sub"]
    try:
        user_id = uuid.UUID(user_id_str)
    except ValueError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token payload")
    
    result = await db.execute(
        select(User)
        .options(
            selectinload(User.role_rel).selectinload(Role.permissions)
        )
        .where(User.id == user_id)
    )
    user = result.scalar_one_or_none()
    
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Inactive user account")
    
    return user

def require_permission(permission_name: str) -> Callable:
    """
    Enforces that the authenticated user possesses the specific permission (or is Platform Admin).
    """
    async def permission_checker(current_user: User = Depends(get_current_user)) -> User:
        # Platform Admin has universal override
        if current_user.role_rel and current_user.role_rel.name == "platform_admin":
            return current_user
        
        user_permissions = current_user.permissions_list
        if permission_name not in user_permissions:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Permission '{permission_name}' required for this action"
            )
        return current_user
    
    return permission_checker

def require_any_permission(permission_names: List[str]) -> Callable:
    """
    Enforces that the user has at least one of the specified permissions.
    """
    async def any_permission_checker(current_user: User = Depends(get_current_user)) -> User:
        if current_user.role_rel and current_user.role_rel.name == "platform_admin":
            return current_user
        
        user_permissions = set(current_user.permissions_list)
        if not user_permissions.intersection(set(permission_names)):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"One of {permission_names} permissions required"
            )
        return current_user
    
    return any_permission_checker

def require_role(role_name: str) -> Callable:
    """
    Enforces that the user belongs to a specific role.
    """
    async def role_checker(current_user: User = Depends(get_current_user)) -> User:
        if not current_user.role_rel or current_user.role_rel.name != role_name:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Role '{role_name}' required for this action"
            )
        return current_user
    
    return role_checker

# Legacy aliases for backward compatibility
get_current_admin = require_permission("cms.view")
get_current_super_admin = require_role("platform_admin")
