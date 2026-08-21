import uuid
from datetime import datetime, timezone
from sqlalchemy import String, Text, Boolean, DateTime, Integer
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class SiteSettings(Base):
    __tablename__ = "site_settings"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    business_name: Mapped[str] = mapped_column(String(255), default="Falgoon Little Star Nursery")
    tagline: Mapped[str] = mapped_column(String(255), default="Little beginnings. Bright futures.")
    logo_url: Mapped[str] = mapped_column(String(500), default="")
    favicon_url: Mapped[str] = mapped_column(String(500), default="")
    
    location_area: Mapped[str] = mapped_column(String(255), default="London")
    city: Mapped[str] = mapped_column(String(255), default="London")
    country: Mapped[str] = mapped_column(String(255), default="United Kingdom")
    age_range: Mapped[str] = mapped_column(String(100), default="3 months to 5 years")
    opening_hours_description: Mapped[str] = mapped_column(Text, default="Full-day care & flexible sessions Monday to Friday. Contact us for current nursery hours.")
    opening_hours_days: Mapped[str] = mapped_column(String(255), default="Monday to Friday (Excluding Bank Holidays)")
    contact_email: Mapped[str] = mapped_column(String(255), default="enquiries@falgoonlittlestar.co.uk")
    contact_phone: Mapped[str] = mapped_column(String(100), default="020 8000 0000")
    transport_info: Mapped[str] = mapped_column(Text, default="Conveniently accessible via London bus and underground links. Pram parking available on-site.")
    funded_hours_summary: Mapped[str] = mapped_column(Text, default="Eligible 9-month, 2-year, and 3-to-4-year-old 15 & 30 government-funded hours accepted.")
    tax_free_childcare_info: Mapped[str] = mapped_column(Text, default="Registered for UK Tax-Free Childcare & Childcare Vouchers to support working families.")
    
    # Dynamic Header configuration
    header_variant: Mapped[str] = mapped_column(String(100), default="default") # default, centered_logo, minimal, split_navigation
    header_sticky: Mapped[bool] = mapped_column(Boolean, default=True)
    header_cta_label: Mapped[str] = mapped_column(String(100), default="Book a Tour")
    header_cta_url: Mapped[str] = mapped_column(String(255), default="#book-a-tour")
    header_bg: Mapped[str] = mapped_column(String(100), default="#FFFDF8")
    header_text_color: Mapped[str] = mapped_column(String(100), default="#263638")

    # Dynamic Footer configuration
    footer_variant: Mapped[str] = mapped_column(String(100), default="default") # default, centered, columns_4, minimal
    footer_bg: Mapped[str] = mapped_column(String(100), default="#087681")
    footer_text_color: Mapped[str] = mapped_column(String(100), default="#FFFFFF")
    footer_copyright: Mapped[str] = mapped_column(String(255), default="© 2026 Falgoon Little Star Nursery. All Rights Reserved. Registered in England & Wales.")
    footer_columns: Mapped[list] = mapped_column(JSONB, default=list)

    # Social links & extra structured settings
    social_links: Mapped[dict] = mapped_column(JSONB, default=dict)
    meta_title: Mapped[str] = mapped_column(String(255), default="Falgoon Little Star Nursery | London Early Years Day Care")
    meta_description: Mapped[str] = mapped_column(Text, default="Nurturing, modern Day Nursery in London providing exceptional Early Years care for babies, toddlers, and pre-schoolers with funded childcare places.")
    
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

class ThemeSettings(Base):
    __tablename__ = "theme_settings"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    theme_name: Mapped[str] = mapped_column(String(100), default="Falgoon Warm Nursery Default")
    
    # Colors
    color_primary: Mapped[str] = mapped_column(String(50), default="#159EAA") # Teal
    color_primary_dark: Mapped[str] = mapped_column(String(50), default="#087681") # Deep Teal
    color_secondary: Mapped[str] = mapped_column(String(50), default="#F5CB59") # Sunshine Yellow
    color_accent_coral: Mapped[str] = mapped_column(String(50), default="#F27D88") # Soft Coral
    color_accent_mint: Mapped[str] = mapped_column(String(50), default="#E7F5E9") # Mint Green
    color_background: Mapped[str] = mapped_column(String(50), default="#FFFDF8") # Warm Cream
    color_surface: Mapped[str] = mapped_column(String(50), default="#FFFFFF") # Surface Card White
    color_text: Mapped[str] = mapped_column(String(50), default="#263638") # Deep Slate
    color_text_muted: Mapped[str] = mapped_column(String(50), default="#657477") # Soft Grey
    
    # Typography & Sizing
    font_heading: Mapped[str] = mapped_column(String(100), default="Fredoka, sans-serif")
    font_body: Mapped[str] = mapped_column(String(100), default="Nunito, sans-serif")
    radius_card: Mapped[str] = mapped_column(String(50), default="2rem") # 32px
    radius_button: Mapped[str] = mapped_column(String(50), default="9999px") # Pill
    container_max_width: Mapped[str] = mapped_column(String(50), default="80rem") # 1280px (max-w-7xl)
    section_spacing: Mapped[str] = mapped_column(String(50), default="5rem")
    card_shadow: Mapped[str] = mapped_column(String(100), default="0 10px 25px -5px rgba(21, 158, 170, 0.08)")
    
    # Custom Extra Tokens
    extra_tokens: Mapped[dict] = mapped_column(JSONB, default=dict)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))
