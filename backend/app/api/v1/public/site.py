from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select, or_
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.db.session import get_db
from app.models.site_settings import SiteSettings, ThemeSettings
from app.models.announcement import Announcement
from app.models.page import Page, PageSection
from app.models.navigation import NavigationItem
from app.models.room import Room, Facility
from app.models.curriculum import EYFSArea, DailyRoutineStep, SafeguardingPillar, TeamMemberRole
from app.models.testimonial import Testimonial, FAQ, NewsPost, Policy
from app.models.media import MediaItem
from app.models.gallery import GalleryItem
from app.models.fees_funding import FeeFundingItem

router = APIRouter()

@router.get("/site")
async def get_public_site_data(db: AsyncSession = Depends(get_db)):
    """
    Returns aggregated public site data in a single optimized payload.
    Used by the frontend to render the complete website seamlessly.
    """
    # 1. Site & Theme settings
    site_res = await db.execute(select(SiteSettings).limit(1))
    site_settings = site_res.scalar_one_or_none()
    
    theme_res = await db.execute(select(ThemeSettings).where(ThemeSettings.is_active == True).limit(1))
    theme_settings = theme_res.scalar_one_or_none()
    
    # 2. Active Top Bar Announcement
    ann_res = await db.execute(
        select(Announcement)
        .where(Announcement.is_active == True)
        .order_by(Announcement.priority.asc(), Announcement.created_at.desc())
        .limit(1)
    )
    announcement = ann_res.scalar_one_or_none()

    # 3. Navigation items
    nav_res = await db.execute(
        select(NavigationItem)
        .where(NavigationItem.is_visible == True)
        .order_by(NavigationItem.sort_order)
    )
    navigation = nav_res.scalars().all()
    
    # 4. Homepage and its sections
    page_res = await db.execute(
        select(Page)
        .options(selectinload(Page.sections))
        .where(Page.slug == "home")
        .limit(1)
    )
    homepage = page_res.scalar_one_or_none()
    
    # 5. Content entities
    rooms_res = await db.execute(select(Room).where(Room.is_active == True).order_by(Room.sort_order))
    rooms = rooms_res.scalars().all()
    
    facilities_res = await db.execute(select(Facility).where(Facility.is_active == True).order_by(Facility.sort_order))
    facilities = facilities_res.scalars().all()
    
    eyfs_res = await db.execute(select(EYFSArea).where(EYFSArea.is_active == True).order_by(EYFSArea.sort_order))
    eyfs = eyfs_res.scalars().all()
    
    routines_res = await db.execute(select(DailyRoutineStep).where(DailyRoutineStep.is_active == True).order_by(DailyRoutineStep.sort_order))
    routines = routines_res.scalars().all()
    
    safeguarding_res = await db.execute(select(SafeguardingPillar).where(SafeguardingPillar.is_active == True).order_by(SafeguardingPillar.sort_order))
    safeguarding = safeguarding_res.scalars().all()
    
    team_res = await db.execute(select(TeamMemberRole).where(TeamMemberRole.is_active == True).order_by(TeamMemberRole.sort_order))
    team = team_res.scalars().all()
    
    testimonials_res = await db.execute(select(Testimonial).where(Testimonial.is_active == True).order_by(Testimonial.sort_order))
    testimonials = testimonials_res.scalars().all()
    
    faqs_res = await db.execute(select(FAQ).where(FAQ.is_active == True).order_by(FAQ.sort_order))
    faqs = faqs_res.scalars().all()
    
    news_res = await db.execute(select(NewsPost).where(NewsPost.is_published == True).order_by(NewsPost.sort_order))
    news = news_res.scalars().all()
    
    policies_res = await db.execute(select(Policy).where(Policy.is_active == True).order_by(Policy.sort_order))
    policies = policies_res.scalars().all()
    
    fees_res = await db.execute(select(FeeFundingItem).where(FeeFundingItem.is_visible == True).order_by(FeeFundingItem.sort_order))
    fees_funding = fees_res.scalars().all()
    
    gallery_res = await db.execute(select(GalleryItem).where(GalleryItem.is_visible == True).order_by(GalleryItem.sort_order, GalleryItem.created_at.desc()))
    gallery = gallery_res.scalars().all()
    if not gallery:
        media_res = await db.execute(select(MediaItem).order_by(MediaItem.created_at.desc()))
        gallery = media_res.scalars().all()
    
    return {
        "status": "success",
        "settings": site_settings,
        "theme": theme_settings,
        "announcement": announcement,
        "navigation": navigation,
        "page": homepage,
        "rooms": rooms,
        "facilities": facilities,
        "eyfs": eyfs,
        "routines": routines,
        "safeguarding": safeguarding,
        "team_roles": team,
        "testimonials": testimonials,
        "faqs": faqs,
        "news": news,
        "policies": policies,
        "fees_funding": fees_funding,
        "gallery": gallery
    }

@router.get("/gallery")
async def get_public_gallery(category: str = None, db: AsyncSession = Depends(get_db)):
    query = select(GalleryItem).where(GalleryItem.is_visible == True, GalleryItem.is_published == True)
    if category and category.lower() != "all":
        query = query.where(GalleryItem.category == category.lower())
    query = query.order_by(GalleryItem.sort_order, GalleryItem.created_at.desc())
    result = await db.execute(query)
    items = result.scalars().all()
    return items

@router.get("/rooms")
async def get_public_rooms(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Room).where(Room.is_active == True).order_by(Room.sort_order))
    return result.scalars().all()

@router.get("/rooms/{slug}")
async def get_public_room_by_slug(slug: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Room).where(
            Room.is_active == True,
            or_(Room.room_code == slug, Room.name.ilike(slug.replace("-", " ")))
        ).limit(1)
    )
    room = result.scalar_one_or_none()
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    return room

@router.get("/daily-rhythm")
async def get_public_daily_rhythm(room_stage: str = None, db: AsyncSession = Depends(get_db)):
    query = select(DailyRoutineStep).where(DailyRoutineStep.is_active == True)
    if room_stage and room_stage.lower() != "all":
        query = query.where(or_(DailyRoutineStep.room_stage == "all", DailyRoutineStep.room_stage == room_stage.lower()))
    query = query.order_by(DailyRoutineStep.sort_order)
    result = await db.execute(query)
    return result.scalars().all()

@router.get("/fees-funding")
async def get_public_fees_funding(item_type: str = None, db: AsyncSession = Depends(get_db)):
    query = select(FeeFundingItem).where(FeeFundingItem.is_visible == True, FeeFundingItem.is_published == True)
    if item_type and item_type.lower() != "all":
        query = query.where(FeeFundingItem.item_type == item_type.lower())
    query = query.order_by(FeeFundingItem.sort_order)
    result = await db.execute(query)
    return result.scalars().all()

@router.get("/announcement")
async def get_public_announcement(db: AsyncSession = Depends(get_db)):
    ann_res = await db.execute(
        select(Announcement)
        .where(Announcement.is_active == True)
        .order_by(Announcement.priority.asc(), Announcement.created_at.desc())
        .limit(1)
    )
    return ann_res.scalar_one_or_none()

@router.get("/settings")
async def get_public_settings(db: AsyncSession = Depends(get_db)):
    site_res = await db.execute(select(SiteSettings).limit(1))
    return site_res.scalar_one_or_none()

@router.get("/theme")
async def get_public_theme(db: AsyncSession = Depends(get_db)):
    theme_res = await db.execute(select(ThemeSettings).where(ThemeSettings.is_active == True).limit(1))
    return theme_res.scalar_one_or_none()

