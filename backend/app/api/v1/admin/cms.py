import uuid
from typing import List, Dict, Any, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, update, delete
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.db.session import get_db
from app.auth.deps import get_current_admin
from app.models.user import User
from app.models.site_settings import SiteSettings, ThemeSettings
from app.models.page import Page, PageSection
from app.models.navigation import NavigationItem
from app.models.room import Room, Facility
from app.models.curriculum import EYFSArea, DailyRoutineStep, SafeguardingPillar, TeamMemberRole
from app.models.testimonial import Testimonial, FAQ, NewsPost, Policy
from app.models.gallery import GalleryItem
from app.models.fees_funding import FeeFundingItem
from app.models.enquiry import Enquiry, TourRequest, RegistrationRequest

from app.schemas.site import SiteSettingsUpdate, ThemeSettingsUpdate
from app.schemas.page import PageSectionUpdate, PageSectionCreate
from app.schemas.content import (
    RoomCreate, RoomUpdate, RoomRead,
    FacilityCreate, FacilityUpdate,
    GalleryItemCreate, GalleryItemUpdate, GalleryItemRead,
    FeeFundingItemCreate, FeeFundingItemUpdate, FeeFundingItemRead,
    DailyRoutineStepCreate, DailyRoutineStepUpdate, DailyRoutineStepRead,
    TestimonialCreate, FAQCreate, NewsPostCreate, PolicyCreate
)

router = APIRouter()

# -------------------------------------------------------------
# 1. Site Settings & Dynamic Theme Design Tokens
# -------------------------------------------------------------
@router.get("/settings")
async def get_cms_settings(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(SiteSettings).limit(1))
    return result.scalar_one_or_none()

@router.put("/settings")
async def update_cms_settings(payload: SiteSettingsUpdate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(SiteSettings).limit(1))
    settings_obj = result.scalar_one_or_none()
    if not settings_obj:
        settings_obj = SiteSettings()
        db.add(settings_obj)
    
    for key, value in payload.model_dump().items():
        setattr(settings_obj, key, value)
    
    await db.commit()
    await db.refresh(settings_obj)
    return settings_obj

@router.get("/theme")
async def get_cms_theme(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(ThemeSettings).where(ThemeSettings.is_active == True).limit(1))
    return result.scalar_one_or_none()

@router.put("/theme")
async def update_cms_theme(payload: ThemeSettingsUpdate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(ThemeSettings).where(ThemeSettings.is_active == True).limit(1))
    theme_obj = result.scalar_one_or_none()
    if not theme_obj:
        theme_obj = ThemeSettings()
        db.add(theme_obj)
    
    for key, value in payload.model_dump().items():
        setattr(theme_obj, key, value)
    
    await db.commit()
    await db.refresh(theme_obj)
    return theme_obj

# -------------------------------------------------------------
# 2. Page Sections & Visual Layout Ordering
# -------------------------------------------------------------
@router.get("/sections")
async def get_page_sections(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(PageSection).order_by(PageSection.sort_order))
    return result.scalars().all()

@router.put("/sections/{section_id}")
async def update_page_section(section_id: uuid.UUID, payload: PageSectionUpdate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(PageSection).where(PageSection.id == section_id))
    section = result.scalar_one_or_none()
    if not section:
        raise HTTPException(status_code=404, detail="Section not found")
    
    update_data = payload.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(section, key, value)
    
    await db.commit()
    await db.refresh(section)
    return section

@router.post("/sections/reorder")
async def reorder_page_sections(order_payload: List[Dict[str, Any]], db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    """
    Expects [{"id": "uuid", "sort_order": 0, "is_visible": true}, ...]
    """
    for item in order_payload:
        sec_id = uuid.UUID(item["id"])
        await db.execute(
            update(PageSection)
            .where(PageSection.id == sec_id)
            .values(
                sort_order=item.get("sort_order", 0),
                is_visible=item.get("is_visible", True)
            )
        )
    await db.commit()
    return {"status": "reordered_successfully"}

# -------------------------------------------------------------
# 3. Gallery Management CMS
# -------------------------------------------------------------
@router.get("/gallery")
async def list_gallery_items(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(GalleryItem).order_by(GalleryItem.sort_order, GalleryItem.created_at.desc()))
    return result.scalars().all()

@router.post("/gallery")
async def create_gallery_item(payload: GalleryItemCreate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    item = GalleryItem(**payload.model_dump())
    db.add(item)
    await db.commit()
    await db.refresh(item)
    return item

@router.put("/gallery/{item_id}")
async def update_gallery_item(item_id: uuid.UUID, payload: GalleryItemUpdate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(GalleryItem).where(GalleryItem.id == item_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=404, detail="Gallery item not found")
    
    for key, val in payload.model_dump(exclude_unset=True).items():
        setattr(item, key, val)
    
    await db.commit()
    await db.refresh(item)
    return item

@router.delete("/gallery/{item_id}")
async def delete_gallery_item(item_id: uuid.UUID, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    await db.execute(delete(GalleryItem).where(GalleryItem.id == item_id))
    await db.commit()
    return {"status": "deleted"}

@router.post("/gallery/reorder")
async def reorder_gallery_items(order_payload: List[Dict[str, Any]], db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    for item in order_payload:
        item_id = uuid.UUID(item["id"])
        await db.execute(
            update(GalleryItem)
            .where(GalleryItem.id == item_id)
            .values(
                sort_order=item.get("sort_order", 0),
                is_visible=item.get("is_visible", True)
            )
        )
    await db.commit()
    return {"status": "reordered_successfully"}

# -------------------------------------------------------------
# 4. Rooms CMS
# -------------------------------------------------------------
@router.get("/rooms")
async def list_cms_rooms(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(Room).order_by(Room.sort_order))
    return result.scalars().all()

@router.post("/rooms")
async def create_cms_room(payload: RoomCreate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    room = Room(**payload.model_dump())
    db.add(room)
    await db.commit()
    await db.refresh(room)
    return room

@router.put("/rooms/{room_id}")
async def update_cms_room(room_id: uuid.UUID, payload: RoomUpdate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(Room).where(Room.id == room_id))
    room = result.scalar_one_or_none()
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    
    for key, val in payload.model_dump(exclude_unset=True).items():
        setattr(room, key, val)
    
    await db.commit()
    await db.refresh(room)
    return room

@router.delete("/rooms/{room_id}")
async def delete_cms_room(room_id: uuid.UUID, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    await db.execute(delete(Room).where(Room.id == room_id))
    await db.commit()
    return {"status": "deleted"}

@router.post("/rooms/reorder")
async def reorder_cms_rooms(order_payload: List[Dict[str, Any]], db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    for item in order_payload:
        room_id = uuid.UUID(item["id"])
        await db.execute(
            update(Room)
            .where(Room.id == room_id)
            .values(
                sort_order=item.get("sort_order", 0),
                is_active=item.get("is_active", True)
            )
        )
    await db.commit()
    return {"status": "reordered_successfully"}

# -------------------------------------------------------------
# 5. Daily Rhythm / Routine CMS
# -------------------------------------------------------------
@router.get("/daily-rhythm")
async def list_cms_daily_rhythm(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(DailyRoutineStep).order_by(DailyRoutineStep.sort_order))
    return result.scalars().all()

@router.post("/daily-rhythm")
async def create_cms_daily_rhythm(payload: DailyRoutineStepCreate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    item = DailyRoutineStep(**payload.model_dump())
    db.add(item)
    await db.commit()
    await db.refresh(item)
    return item

@router.put("/daily-rhythm/{item_id}")
async def update_cms_daily_rhythm(item_id: uuid.UUID, payload: DailyRoutineStepUpdate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(DailyRoutineStep).where(DailyRoutineStep.id == item_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=404, detail="Daily rhythm item not found")
    
    for key, val in payload.model_dump(exclude_unset=True).items():
        setattr(item, key, val)
    
    await db.commit()
    await db.refresh(item)
    return item

@router.delete("/daily-rhythm/{item_id}")
async def delete_cms_daily_rhythm(item_id: uuid.UUID, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    await db.execute(delete(DailyRoutineStep).where(DailyRoutineStep.id == item_id))
    await db.commit()
    return {"status": "deleted"}

@router.post("/daily-rhythm/reorder")
async def reorder_cms_daily_rhythm(order_payload: List[Dict[str, Any]], db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    for item in order_payload:
        item_id = uuid.UUID(item["id"])
        await db.execute(
            update(DailyRoutineStep)
            .where(DailyRoutineStep.id == item_id)
            .values(
                sort_order=item.get("sort_order", 0),
                is_active=item.get("is_active", True)
            )
        )
    await db.commit()
    return {"status": "reordered_successfully"}

# -------------------------------------------------------------
# 6. Fees & Funding CMS
# -------------------------------------------------------------
@router.get("/fees-funding")
async def list_cms_fees_funding(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(FeeFundingItem).order_by(FeeFundingItem.sort_order))
    return result.scalars().all()

@router.post("/fees-funding")
async def create_cms_fee_funding(payload: FeeFundingItemCreate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    item = FeeFundingItem(**payload.model_dump())
    db.add(item)
    await db.commit()
    await db.refresh(item)
    return item

@router.put("/fees-funding/{item_id}")
async def update_cms_fee_funding(item_id: uuid.UUID, payload: FeeFundingItemUpdate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(FeeFundingItem).where(FeeFundingItem.id == item_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=404, detail="Fees & Funding item not found")
    
    for key, val in payload.model_dump(exclude_unset=True).items():
        setattr(item, key, val)
    
    await db.commit()
    await db.refresh(item)
    return item

@router.delete("/fees-funding/{item_id}")
async def delete_cms_fee_funding(item_id: uuid.UUID, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    await db.execute(delete(FeeFundingItem).where(FeeFundingItem.id == item_id))
    await db.commit()
    return {"status": "deleted"}

@router.post("/fees-funding/reorder")
async def reorder_cms_fees_funding(order_payload: List[Dict[str, Any]], db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    for item in order_payload:
        item_id = uuid.UUID(item["id"])
        await db.execute(
            update(FeeFundingItem)
            .where(FeeFundingItem.id == item_id)
            .values(
                sort_order=item.get("sort_order", 0),
                is_visible=item.get("is_visible", True)
            )
        )
    await db.commit()
    return {"status": "reordered_successfully"}

# -------------------------------------------------------------
# 7. Facilities CMS
# -------------------------------------------------------------
@router.get("/facilities")
async def list_cms_facilities(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(Facility).order_by(Facility.sort_order))
    return result.scalars().all()

@router.put("/facilities/{facility_id}")
async def update_cms_facility(facility_id: uuid.UUID, payload: FacilityUpdate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    result = await db.execute(select(Facility).where(Facility.id == facility_id))
    fac = result.scalar_one_or_none()
    if not fac:
        raise HTTPException(status_code=404, detail="Facility not found")
    
    for key, val in payload.model_dump().items():
        setattr(fac, key, val)
    
    await db.commit()
    await db.refresh(fac)
    return fac

# -------------------------------------------------------------
# 8. Testimonials, FAQs, News, Policies
# -------------------------------------------------------------
@router.get("/testimonials")
async def list_testimonials(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    res = await db.execute(select(Testimonial).order_by(Testimonial.sort_order))
    return res.scalars().all()

@router.post("/testimonials")
async def create_testimonial(payload: TestimonialCreate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    item = Testimonial(**payload.model_dump())
    db.add(item)
    await db.commit()
    await db.refresh(item)
    return item

@router.delete("/testimonials/{item_id}")
async def delete_testimonial(item_id: uuid.UUID, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    await db.execute(delete(Testimonial).where(Testimonial.id == item_id))
    await db.commit()
    return {"status": "deleted"}

@router.get("/faqs")
async def list_faqs(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    res = await db.execute(select(FAQ).order_by(FAQ.sort_order))
    return res.scalars().all()

@router.post("/faqs")
async def create_faq(payload: FAQCreate, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    item = FAQ(**payload.model_dump())
    db.add(item)
    await db.commit()
    await db.refresh(item)
    return item

@router.delete("/faqs/{item_id}")
async def delete_faq(item_id: uuid.UUID, db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    await db.execute(delete(FAQ).where(FAQ.id == item_id))
    await db.commit()
    return {"status": "deleted"}

# -------------------------------------------------------------
# 9. Form Submissions & Enquiries Inbox
# -------------------------------------------------------------
@router.get("/enquiries")
async def list_all_enquiries(db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    general = (await db.execute(select(Enquiry).order_by(Enquiry.created_at.desc()))).scalars().all()
    tours = (await db.execute(select(TourRequest).order_by(TourRequest.created_at.desc()))).scalars().all()
    registrations = (await db.execute(select(RegistrationRequest).order_by(RegistrationRequest.created_at.desc()))).scalars().all()
    
    return {
        "general_enquiries": general,
        "tour_requests": tours,
        "registration_requests": registrations
    }

@router.put("/enquiries/{enquiry_id}/status")
async def update_enquiry_status(enquiry_id: uuid.UUID, payload: Dict[str, str], db: AsyncSession = Depends(get_db), admin: User = Depends(get_current_admin)):
    new_status = payload.get("status", "contacted")
    type_name = payload.get("type", "general")
    
    if type_name == "tour":
        await db.execute(update(TourRequest).where(TourRequest.id == enquiry_id).values(status=new_status))
    elif type_name == "registration":
        await db.execute(update(RegistrationRequest).where(RegistrationRequest.id == enquiry_id).values(status=new_status))
    else:
        await db.execute(update(Enquiry).where(Enquiry.id == enquiry_id).values(status=new_status))
    
    await db.commit()
    return {"status": "updated", "new_status": new_status}

