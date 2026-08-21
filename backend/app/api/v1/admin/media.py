import os
import uuid
import aiofiles
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.db.session import get_db
from app.auth.deps import get_current_admin
from app.models.user import User
from app.models.media import MediaItem

router = APIRouter()

ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml", "image/gif"]
MAX_FILE_SIZE = 10 * 1024 * 1024 # 10MB

@router.get("/")
async def list_media(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(MediaItem).order_by(MediaItem.created_at.desc()))
    return result.scalars().all()

@router.post("/upload")
async def upload_media_file(
    file: UploadFile = File(...),
    alt_text: str = Form(""),
    title: str = Form(""),
    category: str = Form("general"),
    db: AsyncSession = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    if file.content_type not in ALLOWED_MIME_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported file format {file.content_type}. Allowed: JPEG, PNG, WebP, SVG, GIF."
        )

    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    
    file_ext = os.path.splitext(file.filename or "")[1].lower()
    if not file_ext:
        file_ext = ".jpg"
    
    unique_filename = f"{uuid.uuid4().hex}{file_ext}"
    target_path = os.path.join(settings.UPLOAD_DIR, unique_filename)

    file_bytes = await file.read()
    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File exceeds maximum 10MB limit.")

    async with aiofiles.open(target_path, "wb") as f:
        await f.write(file_bytes)

    media_url = f"/uploads/{unique_filename}"

    media_obj = MediaItem(
        filename=unique_filename,
        original_name=file.filename or "uploaded_image",
        file_path=target_path,
        url=media_url,
        mime_type=file.content_type or "image/jpeg",
        file_size_bytes=len(file_bytes),
        alt_text=alt_text or file.filename or "",
        title=title or file.filename or "",
        category=category or "general"
    )

    db.add(media_obj)
    await db.commit()
    await db.refresh(media_obj)

    return media_obj

@router.delete("/{media_id}")
async def delete_media(media_id: uuid.UUID, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(MediaItem).where(MediaItem.id == media_id))
    media_obj = result.scalar_one_or_none()
    if not media_obj:
        raise HTTPException(status_code=404, detail="Media item not found")

    if os.path.exists(media_obj.file_path):
        try:
            os.remove(media_obj.file_path)
        except OSError:
            pass

    await db.execute(delete(MediaItem).where(MediaItem.id == media_id))
    await db.commit()
    return {"status": "deleted"}
