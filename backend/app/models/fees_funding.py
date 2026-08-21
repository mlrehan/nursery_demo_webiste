import uuid
from datetime import datetime, timezone
from sqlalchemy import String, Text, Boolean, Integer, DateTime
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class FeeFundingItem(Base):
    __tablename__ = "fee_funding_items"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    subtitle: Mapped[str] = mapped_column(String(255), nullable=False, default="")
    description: Mapped[str] = mapped_column(Text, nullable=False, default="")
    item_type: Mapped[str] = mapped_column(String(50), nullable=False, default="funding") # funding, support, fee, included
    badge_text: Mapped[str] = mapped_column(String(100), nullable=False, default="")
    icon_name: Mapped[str] = mapped_column(String(50), nullable=False, default="Sparkles")
    pricing_details: Mapped[str] = mapped_column(String(255), nullable=False, default="")
    cta_label: Mapped[str] = mapped_column(String(100), nullable=False, default="")
    cta_url: Mapped[str] = mapped_column(String(500), nullable=False, default="")
    features_list: Mapped[list] = mapped_column(JSONB, nullable=False, default=list)
    
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    is_visible: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    is_published: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))
