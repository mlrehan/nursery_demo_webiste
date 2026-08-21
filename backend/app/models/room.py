import uuid
from datetime import datetime, timezone
from sqlalchemy import String, Text, Boolean, Integer, DateTime
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class Room(Base):
    __tablename__ = "rooms"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    room_code: Mapped[str] = mapped_column(String(50), unique=True, index=True, nullable=False) # babies, toddlers, preschool
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    age_group: Mapped[str] = mapped_column(String(100), nullable=False)
    short_description: Mapped[str] = mapped_column(Text, nullable=False)
    full_description: Mapped[str] = mapped_column(Text, nullable=False)
    
    accent_color: Mapped[str] = mapped_column(String(50), default="#159EAA")
    badge_bg: Mapped[str] = mapped_column(String(100), default="bg-[#DDF4F2] text-[#087681]")
    bg_light: Mapped[str] = mapped_column(String(100), default="bg-[#F4FBFA]")
    border_color: Mapped[str] = mapped_column(String(100), default="border-[#DDF4F2]")
    image_url: Mapped[str] = mapped_column(String(500), default="")
    
    key_features: Mapped[list] = mapped_column(JSONB, default=list)
    daily_rhythm: Mapped[list] = mapped_column(JSONB, default=list)
    ratio: Mapped[str] = mapped_column(String(50), default="1:3")
    capacity: Mapped[str] = mapped_column(String(50), default="12 children")
    settling_approach: Mapped[str] = mapped_column(Text, default="")
    
    sort_order: Mapped[int] = mapped_column(Integer, default=0)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

class Facility(Base):
    __tablename__ = "facilities"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    facility_code: Mapped[str] = mapped_column(String(50), unique=True, index=True, nullable=False)
    title: Mapped[str] = mapped_column(String(100), nullable=False)
    tagline: Mapped[str] = mapped_column(String(100), default="")
    description: Mapped[str] = mapped_column(Text, nullable=False)
    icon_name: Mapped[str] = mapped_column(String(50), default="Sparkles")
    image_url: Mapped[str] = mapped_column(String(500), default="")
    highlights: Mapped[list] = mapped_column(JSONB, default=list)
    
    sort_order: Mapped[int] = mapped_column(Integer, default=0)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))
