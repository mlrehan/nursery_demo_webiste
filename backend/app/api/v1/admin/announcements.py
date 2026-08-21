import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.models.announcement import Announcement
from app.schemas.announcement import AnnouncementRead, AnnouncementCreate, AnnouncementUpdate
from app.auth.deps import require_permission

router = APIRouter()

@router.get("", response_model=List[AnnouncementRead], dependencies=[Depends(require_permission("announcements.view"))])
async def list_announcements(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Announcement).order_by(Announcement.priority.asc(), Announcement.created_at.desc()))
    return result.scalars().all()

@router.post("", response_model=AnnouncementRead, dependencies=[Depends(require_permission("announcements.manage"))])
async def create_announcement(payload: AnnouncementCreate, db: AsyncSession = Depends(get_db)):
    obj = Announcement(**payload.model_dump())
    db.add(obj)
    await db.commit()
    await db.refresh(obj)
    return obj

@router.put("/{announcement_id}", response_model=AnnouncementRead, dependencies=[Depends(require_permission("announcements.manage"))])
async def update_announcement(announcement_id: uuid.UUID, payload: AnnouncementUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Announcement).where(Announcement.id == announcement_id))
    obj = result.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="Announcement not found")
    
    data = payload.model_dump(exclude_unset=True)
    for k, v in data.items():
        setattr(obj, k, v)
    
    await db.commit()
    await db.refresh(obj)
    return obj

@router.delete("/{announcement_id}", dependencies=[Depends(require_permission("announcements.manage"))])
async def delete_announcement(announcement_id: uuid.UUID, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Announcement).where(Announcement.id == announcement_id))
    obj = result.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="Announcement not found")
    
    await db.delete(obj)
    await db.commit()
    return {"message": "Announcement deleted successfully"}
