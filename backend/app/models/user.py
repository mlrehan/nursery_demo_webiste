import enum
import uuid
from typing import Optional
from datetime import datetime, timezone
from sqlalchemy import String, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import Enum as SQLEnum
from app.db.base import Base


class UserRole(str, enum.Enum):
    PLATFORM_ADMIN = "platform_admin"
    GUARDIAN = "guardian"
    TUTOR = "tutor"

    # Legacy aliases
    SUPER_ADMIN = "platform_admin"
    ADMIN = "platform_admin"
    EDITOR = "tutor"

class User(Base):
    __tablename__ = "users"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    full_name: Mapped[str] = mapped_column(String(255), nullable=False, default="User")
    
    # Role foreign key relation (Dynamic RBAC)
    role_id: Mapped[Optional[uuid.UUID]] = mapped_column(UUID(as_uuid=True), ForeignKey("roles.id", ondelete="SET NULL"), nullable=True)
    role_rel: Mapped[Optional["Role"]] = relationship("Role", back_populates="users", lazy="selectin")
    
    # Database role column mapping (with default for DB constraint backwards-compatibility)
    role_name: Mapped[Optional[str]] = mapped_column(
        "role",
        String(50),
        nullable=True,
        default=UserRole.GUARDIAN.value
    )
    
    # Phone, avatar & role-specific profile details
    phone: Mapped[str] = mapped_column(String(100), default="")
    avatar_url: Mapped[str] = mapped_column(String(500), default="")
    profile_details: Mapped[dict] = mapped_column(JSONB, default=dict)
    
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    @property
    def role(self) -> str:
        if self.role_rel:
            return self.role_rel.name

        if self.role_name:
            return self.role_name

        return UserRole.GUARDIAN.value


    @role.setter
    def role(self, value: str | UserRole):
        if isinstance(value, UserRole):
            value = value.value

        self.role_name = value

    @property
    def permissions_list(self) -> list[str]:
        if self.role_rel and self.role_rel.permissions:
            return [p.name for p in self.role_rel.permissions]
        return []
