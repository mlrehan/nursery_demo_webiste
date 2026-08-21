import uuid
from datetime import datetime, timezone
from sqlalchemy import String, Text, Boolean, DateTime, Integer
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class Announcement(Base):
    __tablename__ = "announcements"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title: Mapped[str] = mapped_column(String(255), default="Nursery Announcement")
    message: Mapped[str] = mapped_column(Text, nullable=False, default="A warm, safe and nurturing Early Years start in London")
    badge_text: Mapped[str] = mapped_column(String(100), default="London Day Nursery")
    link_url: Mapped[str] = mapped_column(String(255), default="")
    link_label: Mapped[str] = mapped_column(String(100), default="Learn More")
    is_external: Mapped[bool] = mapped_column(Boolean, default=False)
    bg_color: Mapped[str] = mapped_column(String(50), default="#FFF4CF")
    text_color: Mapped[str] = mapped_column(String(50), default="#263638")
    icon_name: Mapped[str] = mapped_column(String(50), default="Sparkles")
    is_dismissible: Mapped[bool] = mapped_column(Boolean, default=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    priority: Mapped[int] = mapped_column(Integer, default=1)
    version: Mapped[int] = mapped_column(Integer, default=1) # Incrementing resets dismissal state
    start_date: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)
    end_date: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))
