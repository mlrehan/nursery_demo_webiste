import uuid
from typing import Optional, Dict, Any, List
from pydantic import BaseModel

class SiteSettingsBase(BaseModel):
    business_name: str = "Falgoon Little Star Nursery"
    tagline: str = "Little beginnings. Bright futures."
    logo_url: str = ""
    favicon_url: str = ""
    location_area: str = "London"
    city: str = "London"
    country: str = "United Kingdom"
    age_range: str = "3 months to 5 years"
    opening_hours_description: str = "Full-day care & flexible sessions Monday to Friday."
    opening_hours_days: str = "Monday to Friday (Excluding Bank Holidays)"
    contact_email: str = "enquiries@falgoonlittlestar.co.uk"
    contact_phone: str = "020 8000 0000"
    transport_info: str = "Conveniently accessible via London bus and underground links. Pram parking available on-site."
    funded_hours_summary: str = "Eligible 9-month, 2-year, and 3-to-4-year-old 15 & 30 government-funded hours accepted."
    tax_free_childcare_info: str = "Registered for UK Tax-Free Childcare & Childcare Vouchers."
    
    # Header config
    header_variant: str = "default"
    header_sticky: bool = True
    header_cta_label: str = "Book a Tour"
    header_cta_url: str = "#book-a-tour"
    header_bg: str = "#FFFDF8"
    header_text_color: str = "#263638"

    # Footer config
    footer_variant: str = "default"
    footer_bg: str = "#087681"
    footer_text_color: str = "#FFFFFF"
    footer_copyright: str = "© 2026 Falgoon Little Star Nursery. All Rights Reserved."
    footer_columns: List[Dict[str, Any]] = []

    social_links: Dict[str, Any] = {}
    meta_title: str = "Falgoon Little Star Nursery | London Early Years Day Care"
    meta_description: str = "Nurturing, modern Day Nursery in London providing exceptional Early Years care."

class SiteSettingsUpdate(BaseModel):
    business_name: Optional[str] = None
    tagline: Optional[str] = None
    logo_url: Optional[str] = None
    favicon_url: Optional[str] = None
    location_area: Optional[str] = None
    city: Optional[str] = None
    country: Optional[str] = None
    age_range: Optional[str] = None
    opening_hours_description: Optional[str] = None
    opening_hours_days: Optional[str] = None
    contact_email: Optional[str] = None
    contact_phone: Optional[str] = None
    transport_info: Optional[str] = None
    funded_hours_summary: Optional[str] = None
    tax_free_childcare_info: Optional[str] = None
    header_variant: Optional[str] = None
    header_sticky: Optional[bool] = None
    header_cta_label: Optional[str] = None
    header_cta_url: Optional[str] = None
    header_bg: Optional[str] = None
    header_text_color: Optional[str] = None
    footer_variant: Optional[str] = None
    footer_bg: Optional[str] = None
    footer_text_color: Optional[str] = None
    footer_copyright: Optional[str] = None
    footer_columns: Optional[List[Dict[str, Any]]] = None
    social_links: Optional[Dict[str, Any]] = None
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None

class ThemeSettingsBase(BaseModel):
    theme_name: str = "Falgoon Warm Nursery Default"
    color_primary: str = "#159EAA"
    color_primary_dark: str = "#087681"
    color_secondary: str = "#F5CB59"
    color_accent_coral: str = "#F27D88"
    color_accent_mint: str = "#E7F5E9"
    color_background: str = "#FFFDF8"
    color_surface: str = "#FFFFFF"
    color_text: str = "#263638"
    color_text_muted: str = "#657477"
    font_heading: str = "Fredoka, sans-serif"
    font_body: str = "Nunito, sans-serif"
    radius_card: str = "2rem"
    radius_button: str = "9999px"
    container_max_width: str = "80rem"
    section_spacing: str = "5rem"
    card_shadow: str = "0 10px 25px -5px rgba(21, 158, 170, 0.08)"
    extra_tokens: Dict[str, Any] = {}
    is_active: bool = True

class ThemeSettingsUpdate(BaseModel):
    theme_name: Optional[str] = None
    color_primary: Optional[str] = None
    color_primary_dark: Optional[str] = None
    color_secondary: Optional[str] = None
    color_accent_coral: Optional[str] = None
    color_accent_mint: Optional[str] = None
    color_background: Optional[str] = None
    color_surface: Optional[str] = None
    color_text: Optional[str] = None
    color_text_muted: Optional[str] = None
    font_heading: Optional[str] = None
    font_body: Optional[str] = None
    radius_card: Optional[str] = None
    radius_button: Optional[str] = None
    container_max_width: Optional[str] = None
    section_spacing: Optional[str] = None
    card_shadow: Optional[str] = None
    extra_tokens: Optional[Dict[str, Any]] = None
    is_active: Optional[bool] = None
