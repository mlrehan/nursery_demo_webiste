import asyncio
import os
import sys
import uuid
import shutil
from datetime import datetime, timezone

# Add backend directory to sys.path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import select
from sqlalchemy.orm import selectinload
from app.db.session import AsyncSessionLocal
from app.core.config import settings
from app.core.security import get_password_hash
from app.models import (
    Role, Permission, role_permissions,
    User, UserRole,
    Announcement,
    SiteSettings, ThemeSettings,
    Page, PageSection,
    NavigationItem,
    MediaItem, GalleryItem, FeeFundingItem,
    Room, Facility,
    EYFSArea, DailyRoutineStep, SafeguardingPillar, TeamMemberRole,
    Testimonial, FAQ, NewsPost, Policy,
    Enquiry, TourRequest, RegistrationRequest
)

ALL_PERMISSIONS = [
    # Dashboard permissions
    {"name": "dashboard.admin", "display_name": "Access Admin Dashboard", "category": "Dashboard", "description": "View and interact with the Platform Admin Dashboard"},
    {"name": "dashboard.guardian", "display_name": "Access Guardian Dashboard", "category": "Dashboard", "description": "View and interact with the Guardian Parent Dashboard"},
    {"name": "dashboard.tutor", "display_name": "Access Tutor Dashboard", "category": "Dashboard", "description": "View and interact with the Tutor Staff Dashboard"},

    # CMS & Content Management
    {"name": "cms.view", "display_name": "View CMS Controls", "category": "CMS", "description": "View CMS overview, pages, and theme settings"},
    {"name": "cms.edit", "display_name": "Edit CMS Settings", "category": "CMS", "description": "Update website settings, brand identity, and theme"},
    {"name": "pages.view", "display_name": "View Pages", "category": "Pages", "description": "View website pages and structures"},
    {"name": "pages.create", "display_name": "Create Pages", "category": "Pages", "description": "Create new custom pages"},
    {"name": "pages.edit", "display_name": "Edit Pages", "category": "Pages", "description": "Edit page content and metadata"},
    {"name": "pages.delete", "display_name": "Delete Pages", "category": "Pages", "description": "Delete custom pages"},
    {"name": "pages.publish", "display_name": "Publish Content", "category": "Pages", "description": "Publish or unpublish pages and sections"},
    
    {"name": "sections.view", "display_name": "View Sections", "category": "Sections", "description": "View page layout sections and cards"},
    {"name": "sections.edit", "display_name": "Edit Sections", "category": "Sections", "description": "Modify section content, layout variants, and items"},
    {"name": "sections.reorder", "display_name": "Reorder Sections", "category": "Sections", "description": "Reorder layout sections and cards on pages"},
    {"name": "sections.create", "display_name": "Create Sections", "category": "Sections", "description": "Add new sections to pages"},
    {"name": "sections.delete", "display_name": "Delete Sections", "category": "Sections", "description": "Remove sections from pages"},

    {"name": "announcements.view", "display_name": "View Announcements", "category": "Announcements", "description": "View top bar announcements"},
    {"name": "announcements.manage", "display_name": "Manage Announcements", "category": "Announcements", "description": "Create, edit, schedule, and activate top bar announcements"},

    {"name": "theme.view", "display_name": "View Theme Tokens", "category": "Design & Theme", "description": "Inspect color schemes, typography, and spacing tokens"},
    {"name": "theme.edit", "display_name": "Edit Theme Tokens", "category": "Design & Theme", "description": "Modify live CSS variables, colors, radii, and typography"},

    # Media Library
    {"name": "media.view", "display_name": "View Media Library", "category": "Media", "description": "View uploaded images, documents, and assets"},
    {"name": "media.upload", "display_name": "Upload Media", "category": "Media", "description": "Upload new photography, logos, and policy PDFs"},
    {"name": "media.edit", "display_name": "Edit Media Metadata", "category": "Media", "description": "Update image alt tags and categorizations"},
    {"name": "media.delete", "display_name": "Delete Media", "category": "Media", "description": "Remove media assets from the library"},

    # Users & Roles Management
    {"name": "users.view", "display_name": "View Users", "category": "User Management", "description": "View all registered platform users"},
    {"name": "users.create", "display_name": "Create Users", "category": "User Management", "description": "Register new platform users"},
    {"name": "users.edit", "display_name": "Edit Users", "category": "User Management", "description": "Modify user credentials, profiles, and roles"},
    {"name": "users.delete", "display_name": "Delete Users", "category": "User Management", "description": "Deactivate or delete user accounts"},
    
    {"name": "roles.view", "display_name": "View Roles & Permissions", "category": "Role & Permissions", "description": "View the RBAC permission matrix"},
    {"name": "roles.edit", "display_name": "Modify Role Permissions", "category": "Role & Permissions", "description": "Grant or revoke permissions across Guardian and Tutor roles"},

    {"name": "guardians.view", "display_name": "View Guardians", "category": "Guardians", "description": "View registered parent/guardian profiles"},
    {"name": "guardians.edit", "display_name": "Edit Guardians", "category": "Guardians", "description": "Manage parent details and child links"},

    {"name": "tutors.view", "display_name": "View Tutors", "category": "Tutors", "description": "View nursery practitioners and tutor staff profiles"},
    {"name": "tutors.edit", "display_name": "Edit Tutors", "category": "Tutors", "description": "Manage practitioner rooms, roles, and qualifications"},

    # Enquiries, Tours & Registrations
    {"name": "enquiries.view", "display_name": "View All Enquiries", "category": "Enquiries & Tours", "description": "View all incoming parent tour and admission enquiries"},
    {"name": "enquiries.manage", "display_name": "Manage Enquiries", "category": "Enquiries & Tours", "description": "Update status and internal notes on tour bookings and admissions"},
    {"name": "enquiries.view_own", "display_name": "View Own Enquiries", "category": "Enquiries & Tours", "description": "Allow guardians to view their own submitted tour requests and status"},
    {"name": "enquiries.submit", "display_name": "Submit Enquiries", "category": "Enquiries & Tours", "description": "Book tours and submit nursery admission applications"},

    # Nursery Curriculum, Policies & News
    {"name": "news.view", "display_name": "View News & Events", "category": "Nursery Resources", "description": "Read nursery updates, term dates, and event posts"},
    {"name": "news.manage", "display_name": "Manage News & Events", "category": "Nursery Resources", "description": "Create, edit, and publish nursery news and seasonal notices"},

    {"name": "policies.view", "display_name": "View Nursery Policies", "category": "Nursery Resources", "description": "Access safeguarding, health, and operational policies"},
    {"name": "policies.manage", "display_name": "Manage Nursery Policies", "category": "Nursery Resources", "description": "Update and publish statutory nursery policies"},

    {"name": "curriculum.view", "display_name": "View EYFS Curriculum", "category": "Nursery Resources", "description": "Access 7 Areas of Learning and daily rhythm guidance"},
    {"name": "curriculum.manage", "display_name": "Manage EYFS Curriculum", "category": "Nursery Resources", "description": "Modify learning objectives and daily schedules"},

    {"name": "rooms.view", "display_name": "View Room Details", "category": "Nursery Resources", "description": "View baby, toddler, and preschool room structures"},
    {"name": "rooms.manage", "display_name": "Manage Rooms", "category": "Nursery Resources", "description": "Edit room capacities, age ranges, and key features"},

    {"name": "meals.view", "display_name": "View Nutrition & Meals", "category": "Nursery Resources", "description": "View daily seasonal menus and allergen details"},
    {"name": "meals.manage", "display_name": "Manage Nutrition & Meals", "category": "Nursery Resources", "description": "Update nursery menus and dietary guides"},

    {"name": "guardian.resources", "display_name": "Access Guardian Resources", "category": "Guardians", "description": "Access parent guides, settling-in tips, and funding schemes"},
    {"name": "tutor.resources", "display_name": "Access Tutor Resources", "category": "Tutors", "description": "Access staff EYFS planning guides, observations structure, and room ratios"},
]

GUARDIAN_DEFAULT_PERMISSIONS = [
    "dashboard.guardian",
    "enquiries.view_own",
    "enquiries.submit",
    "news.view",
    "policies.view",
    "curriculum.view",
    "rooms.view",
    "meals.view",
    "guardian.resources"
]

TUTOR_DEFAULT_PERMISSIONS = [
    "dashboard.tutor",
    "news.view",
    "policies.view",
    "curriculum.view",
    "rooms.view",
    "meals.view",
    "tutor.resources"
]

async def seed_database():
    print("🌱 Starting Falgoon Little Star Nursery Database Seeding...")
    async with AsyncSessionLocal() as session:
        # -------------------------------------------------------------
        # 1. Seed Permissions
        # -------------------------------------------------------------
        print("1. Seeding RBAC Permissions...")
        perm_map = {}
        for p_data in ALL_PERMISSIONS:
            res = await session.execute(select(Permission).where(Permission.name == p_data["name"]))
            perm_obj = res.scalar_one_or_none()
            if not perm_obj:
                perm_obj = Permission(
                    name=p_data["name"],
                    display_name=p_data["display_name"],
                    category=p_data["category"],
                    description=p_data["description"]
                )
                session.add(perm_obj)
                await session.flush()
            perm_map[p_data["name"]] = perm_obj

        # -------------------------------------------------------------
        # 2. Seed Roles
        # -------------------------------------------------------------
        print("2. Seeding RBAC Roles...")
        # Platform Admin Role
        admin_role_res = await session.execute(
            select(Role).options(selectinload(Role.permissions)).where(Role.name == "platform_admin")
        )
        platform_admin_role = admin_role_res.scalar_one_or_none()
        if not platform_admin_role:
            platform_admin_role = Role(
                name="platform_admin",
                display_name="Platform Admin",
                description="Super administrator with unrestricted system control and full CMS capabilities.",
                is_system=True
            )
            platform_admin_role.permissions = list(perm_map.values())
            session.add(platform_admin_role)
        else:
            platform_admin_role.permissions = list(perm_map.values())
        
        # Guardian Role
        guardian_role_res = await session.execute(
            select(Role).options(selectinload(Role.permissions)).where(Role.name == "guardian")
        )
        guardian_role = guardian_role_res.scalar_one_or_none()
        if not guardian_role:
            guardian_role = Role(
                name="guardian",
                display_name="Guardian",
                description="Parents and guardians of enrolled or prospective nursery children.",
                is_system=True
            )
            guardian_role.permissions = [perm_map[name] for name in GUARDIAN_DEFAULT_PERMISSIONS if name in perm_map]
            session.add(guardian_role)
        else:
            guardian_role.permissions = [perm_map[name] for name in GUARDIAN_DEFAULT_PERMISSIONS if name in perm_map]

        # Tutor Role
        tutor_role_res = await session.execute(
            select(Role).options(selectinload(Role.permissions)).where(Role.name == "tutor")
        )
        tutor_role = tutor_role_res.scalar_one_or_none()
        if not tutor_role:
            tutor_role = Role(
                name="tutor",
                display_name="Tutor",
                description="Early Years nursery practitioners, room leaders, and educators.",
                is_system=True
            )
            tutor_role.permissions = [perm_map[name] for name in TUTOR_DEFAULT_PERMISSIONS if name in perm_map]
            session.add(tutor_role)
        else:
            tutor_role.permissions = [perm_map[name] for name in TUTOR_DEFAULT_PERMISSIONS if name in perm_map]

        await session.flush()

        # -------------------------------------------------------------
        # 3. Seed Three Sample Users (Admin, Guardian, Tutor)
        # -------------------------------------------------------------
        print("3. Seeding Sample Users (Platform Admin, Guardian, Tutor)...")

        # User 1: Platform Admin
        admin_email = (
            settings.INITIAL_ADMIN_EMAIL 
            or "admin@falgoonlittlestar.co.uk"
        ).lower()

        admin_res = await session.execute(
            select(User).where(User.email == admin_email)
        )

        admin_user = admin_res.scalar_one_or_none()

        if not admin_user:
            admin_user = User(
                email=admin_email,
                hashed_password=get_password_hash(
                    settings.INITIAL_ADMIN_PASSWORD or "AdminPass123!*"
                ),
                full_name="Nursery Director (Super Admin)",
                role_id=platform_admin_role.id,
                role_name=UserRole.PLATFORM_ADMIN.value,
                phone="020 8000 0000",
                avatar_url="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
                profile_details={
                    "title": "Director of Early Years",
                    "department": "Executive Leadership",
                    "office": "London HQ"
                },
                is_active=True
            )

            session.add(admin_user)

        else:
            admin_user.role = UserRole.PLATFORM_ADMIN
            admin_user.role_id = platform_admin_role.id
            admin_user.role_name = UserRole.PLATFORM_ADMIN.value



        # User 2: Guardian

        guardian_email = "guardian@falgoonlittlestar.co.uk"

        guardian_res = await session.execute(
            select(User).where(User.email == guardian_email)
        )

        guardian_user = guardian_res.scalar_one_or_none()


        if not guardian_user:

            guardian_user = User(
                email=guardian_email,

                hashed_password=get_password_hash(
                    "GuardianPass123!*"
                ),

                full_name="Sarah & Liam Jenkins",

                role=UserRole.GUARDIAN,

                role_id=guardian_role.id,

                role_name=UserRole.GUARDIAN.value,

                phone="07700 900123",

                avatar_url=(
                    "https://images.unsplash.com/"
                    "photo-1544005313-94ddf0286df2"
                    "?q=80&w=300&auto=format&fit=crop"
                ),

                profile_details={
                    "postcode": "SW11 2AB",

                    "children": [
                        {
                            "first_name": "Maya",
                            "dob": "2024-05-14",
                            "age": "22 months",
                            "room": "Shining Toddlers Room (18m–3y)",
                            "key_person": "Claire Davies (Senior Room Leader)",
                            "dietary": "No peanuts / dairy-free milk preference",
                            "days": [
                                "Monday",
                                "Tuesday",
                                "Thursday"
                            ],
                            "pattern": "Full Day (08:00 – 18:00)",
                            "funded_hours": (
                                "15 Hours Government "
                                "Working Parent Funding"
                            )
                        }
                    ],

                    "emergency_contact": {
                        "name": "Liam Jenkins (Father)",
                        "phone": "07700 900999",
                        "relationship": "Father"
                    }
                },

                is_active=True
            )

            session.add(guardian_user)


        else:

            guardian_user.role = UserRole.GUARDIAN
            guardian_user.role_id = guardian_role.id
            guardian_user.role_name = UserRole.GUARDIAN.value




        # User 3: Tutor

        tutor_email = "tutor@falgoonlittlestar.co.uk"


        tutor_res = await session.execute(
            select(User).where(User.email == tutor_email)
        )


        tutor_user = tutor_res.scalar_one_or_none()


        if not tutor_user:

            tutor_user = User(

                email=tutor_email,

                hashed_password=get_password_hash(
                    "TutorPass123!*"
                ),

                full_name="Claire Davies, BA (Hons) EYFS",

                role=UserRole.TUTOR,

                role_id=tutor_role.id,

                role_name=UserRole.TUTOR.value,


                phone="07700 900456",


                avatar_url=(
                    "https://images.unsplash.com/"
                    "photo-1580894732444-8ecded7900cd"
                    "?q=80&w=300&auto=format&fit=crop"
                ),


                profile_details={

                    "job_title":
                        "Senior Early Years Educator & Room Leader",

                    "assigned_room":
                        "Shining Toddlers Room (18m–3y)",

                    "qualifications": [

                        "BA (Hons) Early Childhood Studies",

                        "Paediatric First Aid (Level 3)",

                        "Safeguarding Designated Lead Level 3",

                        "Food Hygiene Level 2"

                    ],

                    "key_children_count": 8,

                    "joined_date": "2023-09-01"

                },


                is_active=True

            )


            session.add(tutor_user)


        else:

            tutor_user.role = UserRole.TUTOR
            tutor_user.role_id = tutor_role.id
            tutor_user.role_name = UserRole.TUTOR.value



        await session.flush()

        # -------------------------------------------------------------
        # 4. Seed Dynamic Top Bar Announcement
        # -------------------------------------------------------------
        print("4. Seeding Announcement Bar...")
        ann_res = await session.execute(select(Announcement).limit(1))
        announcement = ann_res.scalar_one_or_none()
        if not announcement:
            announcement = Announcement(
                title="London Early Years Excellence",
                message="A warm, safe and nurturing Early Years start in London",
                badge_text="London Day Nursery",
                link_url="#fees",
                link_label="Funded Hours Accepted",
                is_external=False,
                bg_color="#FFF4CF",
                text_color="#263638",
                icon_name="Sparkles",
                is_dismissible=True,
                is_active=True,
                priority=1,
                version=1
            )
            session.add(announcement)

        # -------------------------------------------------------------
        # 5. Seed Site Settings
        # -------------------------------------------------------------
        print("5. Seeding Site Settings with Dynamic Header/Footer config...")
        settings_res = await session.execute(select(SiteSettings).limit(1))
        site_settings = settings_res.scalar_one_or_none()
        if not site_settings:
            site_settings = SiteSettings(
                business_name="Falgoon Little Star Nursery",
                tagline="Little beginnings. Bright futures.",
                logo_url="",
                favicon_url="",
                location_area="London",
                city="London",
                country="United Kingdom",
                age_range="3 months to 5 years",
                opening_hours_description="Full-day care & flexible sessions Monday to Friday. Contact us for current nursery hours.",
                opening_hours_days="Monday to Friday (Excluding Bank Holidays)",
                contact_email="enquiries@falgoonlittlestar.co.uk",
                contact_phone="020 8000 0000",
                transport_info="Conveniently accessible via London bus and underground links. Pram parking available on-site.",
                funded_hours_summary="Eligible 9-month, 2-year, and 3-to-4-year-old 15 & 30 government-funded hours accepted.",
                tax_free_childcare_info="Registered for UK Tax-Free Childcare & Childcare Vouchers to support working families.",
                header_variant="default",
                header_sticky=True,
                header_cta_label="Book a Tour",
                header_cta_url="#book-a-tour",
                header_bg="#FFFDF8",
                header_text_color="#263638",
                footer_variant="default",
                footer_bg="#087681",
                footer_text_color="#FFFFFF",
                footer_copyright="© 2026 Falgoon Little Star Nursery. All Rights Reserved. Registered in England & Wales.",
                footer_columns=[
                    {
                        "title": "Our Nursery",
                        "links": [
                            {"label": "About Falgoon", "target": "about"},
                            {"label": "Little Stars Baby Room (3–18m)", "target": "rooms-babies"},
                            {"label": "Shining Toddlers Room (18m–3y)", "target": "rooms-toddlers"},
                            {"label": "Bright Futures Pre-School (3–5y)", "target": "rooms-preschool"},
                            {"label": "Careers & Early Years Team", "target": "careers"}
                        ]
                    },
                    {
                        "title": "Learning & Care",
                        "links": [
                            {"label": "EYFS Curriculum (7 Areas)", "target": "eyfs"},
                            {"label": "Daily Rhythm & Structure", "target": "routine"},
                            {"label": "Fresh Nursery Meals & Nutrition", "target": "meals"},
                            {"label": "Outdoor Sensory Garden", "target": "outdoor"},
                            {"label": "Photo Gallery", "target": "gallery"}
                        ]
                    },
                    {
                        "title": "Parents & Fees",
                        "links": [
                            {"label": "Fees & Funded Childcare (15 & 30h)", "target": "fees"},
                            {"label": "Admissions & 4-Step Journey", "target": "admissions"},
                            {"label": "Frequently Asked Questions", "target": "faqs"},
                            {"label": "Parent Testimonials", "target": "testimonials"},
                            {"label": "Parent Partnership & Key Person", "target": "parents"}
                        ]
                    },
                    {
                        "title": "Safeguarding & Trust",
                        "links": [
                            {"label": "Safeguarding & Child Protection", "target": "safeguarding"},
                            {"label": "Nursery Policies & Procedures", "target": "policies"},
                            {"label": "News, Term Dates & Events", "target": "news"},
                            {"label": "Contact & London Location", "target": "location"},
                            {"label": "Book a Nursery Tour", "target": "book-a-tour"}
                        ]
                    }
                ],
                social_links={
                    "facebook": "https://facebook.com",
                    "instagram": "https://instagram.com",
                    "linkedin": "https://linkedin.com"
                },
                meta_title="Falgoon Little Star Nursery | London Early Years Day Care",
                meta_description="Nurturing, modern Day Nursery in London providing exceptional Early Years care for babies, toddlers, and pre-schoolers with funded childcare places."
            )
            session.add(site_settings)

        # -------------------------------------------------------------
        # 6. Seed Theme Settings
        # -------------------------------------------------------------
        print("6. Seeding Theme Tokens...")
        theme_res = await session.execute(select(ThemeSettings).limit(1))
        theme_settings = theme_res.scalar_one_or_none()
        if not theme_settings:
            theme_settings = ThemeSettings(
                theme_name="Falgoon Warm Nursery Default",
                color_primary="#159EAA",
                color_primary_dark="#087681",
                color_secondary="#F5CB59",
                color_accent_coral="#F27D88",
                color_accent_mint="#E7F5E9",
                color_background="#FFFDF8",
                color_surface="#FFFFFF",
                color_text="#263638",
                color_text_muted="#657477",
                font_heading="Fredoka, sans-serif",
                font_body="Nunito, sans-serif",
                radius_card="2rem",
                radius_button="9999px",
                container_max_width="80rem",
                section_spacing="5rem",
                card_shadow="0 10px 25px -5px rgba(21, 158, 170, 0.08)",
                extra_tokens={
                    "hero_badge_bg": "#DDF4F2",
                    "hero_badge_text": "#087681",
                    "card_shadow": "0 10px 25px -5px rgba(21, 158, 170, 0.08)"
                },
                is_active=True
            )
            session.add(theme_settings)

        # -------------------------------------------------------------
        # 7. Seed Homepage & Page Sections with Layout Variants
        # -------------------------------------------------------------
        print("7. Seeding Homepage and Dynamic Sections...")
        page_res = await session.execute(select(Page).where(Page.slug == "home"))
        homepage = page_res.scalar_one_or_none()
        if not homepage:
            homepage = Page(
                title="Home",
                slug="home",
                meta_title="Falgoon Little Star Nursery | London Early Years Day Care",
                meta_description="Nurturing Day Nursery in London providing exceptional Early Years care.",
                is_published=True
            )
            session.add(homepage)
            await session.flush()

            sections_data = [
                {
                    "section_key": "hero",
                    "section_type": "hero_banner",
                    "variant": "default",
                    "title": "Little beginnings. Bright futures.",
                    "subtitle": "A loving, safe and engaging London Early Years setting where babies, toddlers and pre-schoolers feel deeply cherished, explore through purposeful play, and build confident foundations for life.",
                    "badge": "Welcome to Falgoon Little Star Nursery",
                    "sort_order": 0,
                    "is_visible": True,
                    "status": "published",
                    "content": {
                        "primary_cta_text": "Book a Nursery Tour",
                        "primary_cta_target": "#book-a-tour",
                        "secondary_cta_text": "Explore Our Rooms",
                        "secondary_cta_target": "#rooms",
                        "trust_badges": [
                            {"label": "Caring Early Years Environment", "icon": "Heart"},
                            {"label": "Learning Through Purposeful Play", "icon": "Sparkles"},
                            {"label": "Strong Parent Partnerships", "icon": "ShieldCheck"}
                        ]
                    }
                },
                {
                    "section_key": "quick_info",
                    "section_type": "quick_info_strip",
                    "variant": "default",
                    "title": "Quick Nursery Facts",
                    "sort_order": 1,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "about",
                    "section_type": "about_philosophy",
                    "variant": "default",
                    "title": "Our child-centred philosophy",
                    "subtitle": "At Falgoon Little Star Nursery, we believe every child is born with natural curiosity, boundless potential, and a unique way of experiencing the world.",
                    "badge": "Nurturing Little Minds",
                    "sort_order": 2,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "rooms",
                    "section_type": "rooms_showcase",
                    "variant": "default_cards",
                    "title": "Designed for every stage of development",
                    "subtitle": "Our three bespoke nursery rooms provide stimulating, emotionally safe environments tailored to each age and stage of growth.",
                    "badge": "Our Age-Tailored Rooms",
                    "sort_order": 3,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "facilities",
                    "section_type": "facilities_grid",
                    "variant": "default",
                    "title": "Designed for little explorers",
                    "subtitle": "Every corner of our London nursery is purposefully crafted to stimulate imagination, inspire scientific and artistic curiosity, and ensure comforting emotional safety.",
                    "badge": "Nursery Spaces & Learning Zones",
                    "sort_order": 4,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "eyfs",
                    "section_type": "eyfs_curriculum",
                    "variant": "default",
                    "title": "Early Years Foundation Stage (EYFS)",
                    "subtitle": "We deliver the statutory UK EYFS curriculum through joyful, child-led exploration, creative storytelling, nature connection, and gentle adult guidance.",
                    "badge": "Holistic Curriculum",
                    "sort_order": 5,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "routines",
                    "section_type": "daily_routines",
                    "variant": "default",
                    "title": "A comforting, predictable rhythm",
                    "subtitle": "A structured yet flexible day gives little learners confidence, emotional equilibrium, and joyful anticipation.",
                    "badge": "Predictable & Joyful Daily Rhythm",
                    "sort_order": 6,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "meals",
                    "section_type": "meals_nutrition",
                    "variant": "default",
                    "title": "Fresh, wholesome nutrition every day",
                    "subtitle": "Nourishing growing bodies and minds with balanced, freshly prepared hot lunches, hearty breakfasts, and wholesome fruit snacks.",
                    "badge": "Healthy Food, Happy Tummies",
                    "sort_order": 7,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "outdoor",
                    "section_type": "outdoor_play",
                    "variant": "default",
                    "title": "Fresh air, muddy hands & nature connection",
                    "subtitle": "Our secure outdoor play garden is an essential learning environment where children build gross motor strength, resilience, and sensory wonder daily.",
                    "badge": "Outdoor Play & Garden Exploration",
                    "sort_order": 8,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "safeguarding",
                    "section_type": "safeguarding",
                    "variant": "default",
                    "title": "Your child's safety is our highest promise",
                    "subtitle": "We maintain strict UK safeguarding standards, rigorous staff vetting, comprehensive paediatric first-aid training, and secure access protocols.",
                    "badge": "Safety, Wellbeing & Trust",
                    "sort_order": 9,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "parents",
                    "section_type": "parent_partnership",
                    "variant": "default",
                    "title": "Walking hand-in-hand with families",
                    "subtitle": "We believe parents are a child's first and most important educators. Our partnership ensures complete continuity between home and nursery.",
                    "badge": "Parent Partnership & Trust",
                    "sort_order": 10,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "fees",
                    "section_type": "fees_funding",
                    "variant": "default",
                    "title": "Clear fees & funded childcare support",
                    "subtitle": "Transparent pricing with support for government-funded 15 and 30 hour childcare expansions, tax-free childcare, and workplace voucher schemes.",
                    "badge": "Fees & Government Funding",
                    "sort_order": 11,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "admissions",
                    "section_type": "admissions",
                    "variant": "default",
                    "title": "Joining our Falgoon Little Star family",
                    "subtitle": "We make the registration and settling-in process gentle, reassuring, and completely transparent for your family.",
                    "badge": "Simple 4-Step Journey",
                    "sort_order": 12,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "seasonal",
                    "section_type": "seasonal_banner",
                    "variant": "default",
                    "title": "Now Welcoming Enquiries for 2026 / 2027 Terms",
                    "subtitle": "Places are currently open for babies, toddlers, and pre-school children. Book your personal tour today to meet our team.",
                    "badge": "Limited Places Available",
                    "sort_order": 13,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "tour_booking",
                    "section_type": "tour_booking",
                    "variant": "default",
                    "title": "Book a personal nursery tour",
                    "subtitle": "Come see our warm rooms, sensory garden, and passionate team in action. Choose a convenient morning or afternoon session.",
                    "badge": "See Falgoon in Action",
                    "sort_order": 14,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "testimonials",
                    "section_type": "testimonials",
                    "variant": "default_cards",
                    "title": "Loved by London families",
                    "subtitle": "Real experiences from mothers and fathers whose children have flourished with confidence, kindness, and joy at Falgoon Little Star.",
                    "badge": "Parent Experiences & Reviews",
                    "sort_order": 15,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "gallery",
                    "section_type": "gallery",
                    "variant": "grid",
                    "title": "Glimpses of daily joy and wonder",
                    "subtitle": "Explore moments of artistic creativity, sensory exploration, outdoor garden play, and calm storytime corners in our nursery.",
                    "badge": "Life at Falgoon",
                    "sort_order": 16,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "faqs",
                    "section_type": "faqs",
                    "variant": "default",
                    "title": "Frequently asked questions",
                    "subtitle": "Answers to common questions about admissions, funded childcare schemes, dietary requirements, and daily routines.",
                    "badge": "Helpful Guidance for Parents",
                    "sort_order": 17,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "news",
                    "section_type": "news_events",
                    "variant": "default",
                    "title": "Nursery news, term dates & community events",
                    "subtitle": "Stay up to date with seasonal activities, parent workshops, curriculum spotlights, and London community gatherings.",
                    "badge": "News & Celebrations",
                    "sort_order": 18,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "policies",
                    "section_type": "policies",
                    "variant": "default",
                    "title": "Safeguarding policies & parent handbook",
                    "subtitle": "We operate with full statutory transparency. All nursery policies and procedures are regularly reviewed and available upon request.",
                    "badge": "Statutory Policies & Procedures",
                    "sort_order": 19,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "careers",
                    "section_type": "careers",
                    "variant": "default",
                    "title": "Join our passionate Early Years educator team",
                    "subtitle": "Are you a dedicated nursery practitioner or room leader looking for a supportive, progressive London environment to flourish?",
                    "badge": "Careers at Falgoon",
                    "sort_order": 20,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "location",
                    "section_type": "location",
                    "variant": "default",
                    "title": "Visit our London nursery",
                    "subtitle": "Conveniently situated with excellent London transport links and dedicated safe buggy parking.",
                    "badge": "Convenient London Location",
                    "sort_order": 21,
                    "is_visible": True,
                    "status": "published"
                },
                {
                    "section_key": "final_cta",
                    "section_type": "final_cta",
                    "variant": "default",
                    "title": "Give your child a bright, nurturing beginning",
                    "subtitle": "Join our waiting list or arrange a friendly walkthrough tour today. We would love to welcome you and your little one.",
                    "badge": "Start Your Journey",
                    "sort_order": 22,
                    "is_visible": True,
                    "status": "published"
                }
            ]

            for s_data in sections_data:
                sec = PageSection(
                    page_id=homepage.id,
                    section_key=s_data["section_key"],
                    section_type=s_data["section_type"],
                    variant=s_data.get("variant", "default"),
                    title=s_data.get("title"),
                    subtitle=s_data.get("subtitle"),
                    badge=s_data.get("badge"),
                    sort_order=s_data.get("sort_order", 0),
                    is_visible=s_data.get("is_visible", True),
                    status=s_data.get("status", "published"),
                    content=s_data.get("content", {}),
                    items=s_data.get("items", []),
                    cta=s_data.get("cta", {}),
                    settings=s_data.get("settings", {})
                )
                session.add(sec)

        # -------------------------------------------------------------
        # 8. Seed Navigation Items
        # -------------------------------------------------------------
        print("8. Seeding Navigation Items...")
        nav_res = await session.execute(select(NavigationItem).limit(1))
        if not nav_res.scalar_one_or_none():
            nav_items_data = [
                {"label": "About Us", "target_id": "about", "sort_order": 0},
                {"label": "Our Rooms", "target_id": "rooms", "badge": "3 Rooms", "sort_order": 1},
                {"label": "Learning & EYFS", "target_id": "eyfs", "sort_order": 2},
                {"label": "Daily Routine", "target_id": "routine", "sort_order": 3},
                {"label": "Meals & Nutrition", "target_id": "meals", "sort_order": 4},
                {"label": "Fees & Funding", "target_id": "fees", "badge": "15/30h", "sort_order": 5},
                {"label": "Safeguarding", "target_id": "safeguarding", "sort_order": 6},
                {"label": "Reviews", "target_id": "testimonials", "sort_order": 7},
                {"label": "Gallery", "target_id": "gallery", "sort_order": 8},
                {"label": "FAQs", "target_id": "faqs", "sort_order": 9},
                {"label": "Contact", "target_id": "location", "sort_order": 10},
            ]
            for n_data in nav_items_data:
                nav_obj = NavigationItem(
                    label=n_data["label"],
                    target_id=n_data["target_id"],
                    badge=n_data.get("badge"),
                    sort_order=n_data["sort_order"],
                    location="header",
                    is_visible=True
                )
                session.add(nav_obj)

        # -------------------------------------------------------------
        # 9. Seed Media Items (from assets into MediaItem records)
        # -------------------------------------------------------------
        print("9. Seeding Media Items and Physical Assets...")
        os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
        
        # Candidate assets directories
        assets_candidates = [
            os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "src", "assets", "images"),
            os.path.join("/src", "assets", "images"),
            os.path.join("src", "assets", "images")
        ]
        
        assets_dir = None
        for cand in assets_candidates:
            if os.path.exists(cand):
                assets_dir = cand
                break

        media_map = {}
        # Predefined default image metadata
        default_images_meta = [
            {
                "filename": "babies_nursery_room_1787119125675.jpg",
                "title": "Little Stars Baby Sanctuary",
                "alt_text": "Baby room sensory exploration and peaceful soft play area",
                "category": "spaces"
            },
            {
                "filename": "toddlers_creative_play_1787119138752.jpg",
                "title": "Shining Toddlers Messy & Sensory Play",
                "alt_text": "Toddler engaged in creative sensory play in a bright London room",
                "category": "learning"
            },
            {
                "filename": "preschool_collaborative_learning_1787119153619.jpg",
                "title": "Bright Futures Pre-School STEM & Literacy",
                "alt_text": "Pre-school children collaborating with books and art materials",
                "category": "learning"
            },
            {
                "filename": "hero_nursery_children_1787119109178.jpg",
                "title": "Children Exploring Natural Wooden Toys",
                "alt_text": "Happy children engaged with wooden educational toys in a sunlit nursery",
                "category": "creative"
            },
            {
                "filename": "nursery_outdoor_nature_1787119181913.jpg",
                "title": "Secure Outdoor Sensory Garden & Mud Kitchen",
                "alt_text": "Children safely exploring the outdoor garden and nature path",
                "category": "outdoors"
            },
            {
                "filename": "nursery_healthy_meals_1787119197066.jpg",
                "title": "Fresh Nutritious Chef Cooked Nursery Meals",
                "alt_text": "Freshly prepared colourful and nutritious nursery lunch bowl",
                "category": "meals"
            },
            {
                "filename": "nursery_educator_interaction_1787119218031.jpg",
                "title": "Dedicated Early Years Key Person Guidance",
                "alt_text": "Warm educator supporting a young child with a wooden puzzle toy",
                "category": "creative"
            }
        ]

        for meta in default_images_meta:
            fname = meta["filename"]
            target_path = os.path.join(settings.UPLOAD_DIR, fname)
            
            # If source asset exists and target doesn't, copy it
            if assets_dir and os.path.exists(os.path.join(assets_dir, fname)):
                src_path = os.path.join(assets_dir, fname)
                if not os.path.exists(target_path):
                    shutil.copyfile(src_path, target_path)
            
            # Check or create MediaItem
            m_res = await session.execute(select(MediaItem).where(MediaItem.filename == fname))
            m_obj = m_res.scalar_one_or_none()
            if not m_obj:
                m_obj = MediaItem(
                    filename=fname,
                    original_name=fname,
                    file_path=target_path if os.path.exists(target_path) else f"/src/assets/images/{fname}",
                    url=f"/uploads/{fname}",
                    mime_type="image/jpeg",
                    file_size_bytes=os.path.getsize(target_path) if os.path.exists(target_path) else 102400,
                    alt_text=meta["alt_text"],
                    title=meta["title"],
                    category=meta["category"]
                )
                session.add(m_obj)
                await session.flush()
            media_map[fname] = m_obj

        # -------------------------------------------------------------
        # 10. Seed Gallery Items
        # -------------------------------------------------------------
        print("10. Seeding Gallery Items...")
        gal_count_res = await session.execute(select(GalleryItem).limit(1))
        if not gal_count_res.scalar_one_or_none():
            gallery_defaults = [
                {
                    "filename": "hero_nursery_children_1787119109178.jpg",
                    "title": "Creative Wooden Play",
                    "caption": "Hands-on discovery with natural wooden construction toys",
                    "category": "creative",
                    "sort_order": 0
                },
                {
                    "filename": "babies_nursery_room_1787119125675.jpg",
                    "title": "Baby Sensory Sanctuary",
                    "caption": "Gentle sensory play in our dedicated baby sanctuary",
                    "category": "spaces",
                    "sort_order": 1
                },
                {
                    "filename": "toddlers_creative_play_1787119138752.jpg",
                    "title": "Toddler Discovery",
                    "caption": "Fostering confidence and fine-motor skills through play",
                    "category": "learning",
                    "sort_order": 2
                },
                {
                    "filename": "preschool_collaborative_learning_1787119153619.jpg",
                    "title": "Pre-School Literacy & STEM",
                    "caption": "Collaborative literacy and creative project discovery",
                    "category": "learning",
                    "sort_order": 3
                },
                {
                    "filename": "nursery_outdoor_nature_1787119181913.jpg",
                    "title": "Sensory Nature Garden",
                    "caption": "Active outdoor adventures and sensory garden exploration",
                    "category": "outdoors",
                    "sort_order": 4
                },
                {
                    "filename": "nursery_healthy_meals_1787119197066.jpg",
                    "title": "Fresh Cooked Meals",
                    "caption": "Freshly cooked balanced meals prepared daily by our chef",
                    "category": "meals",
                    "sort_order": 5
                },
                {
                    "filename": "nursery_educator_interaction_1787119218031.jpg",
                    "title": "Nurturing Key Person Support",
                    "caption": "Attentive, nurturing key-person guidance at every stage",
                    "category": "creative",
                    "sort_order": 6
                }
            ]
            for g_data in gallery_defaults:
                m_obj = media_map.get(g_data["filename"])
                gal_item = GalleryItem(
                    media_id=m_obj.id if m_obj else None,
                    image_url=m_obj.url if m_obj else f"/uploads/{g_data['filename']}",
                    title=g_data["title"],
                    caption=g_data["caption"],
                    alt_text=m_obj.alt_text if m_obj else g_data["title"],
                    category=g_data["category"],
                    sort_order=g_data["sort_order"],
                    is_visible=True,
                    is_published=True
                )
                session.add(gal_item)

        # -------------------------------------------------------------
        # 11. Seed Nursery Rooms
        # -------------------------------------------------------------
        print("11. Seeding Nursery Rooms & Facilities...")
        room_count_res = await session.execute(select(Room).limit(1))
        if not room_count_res.scalar_one_or_none():
            rooms_seed_data = [
                {
                    "name": "Little Stars Baby Room",
                    "room_code": "babies",
                    "age_group": "3 months – 18 months",
                    "accent_color": "#F27D88",
                    "badge_bg": "bg-[#FBE4E7] text-[#C24151]",
                    "bg_light": "bg-[#FFF8F9]",
                    "border_color": "border-[#FBE4E7]",
                    "filename": "babies_nursery_room_1787119125675.jpg",
                    "short_description": "A gentle, peaceful sanctuary designed to mirror the warmth of home, focusing on sensory discovery, emotional security, and loving bonds.",
                    "full_description": "Our baby room is a cosy, softly lit haven with dedicated sleeping pods, barefoot-friendly padded zones, and rich sensory exploration baskets. Our experienced practitioners provide responsive care following each baby’s individual home routine.",
                    "key_features": [
                        "Dedicated calm sleep sanctuary with individual cots",
                        "Montessori-inspired natural wooden & sensory treasure baskets",
                        "Gentle tummy time mats and low mirror bars for self-discovery",
                        "Tailored individual feeding and sleep routines matching home",
                        "Daily visual updates on bottles, naps, and milestone moments"
                    ],
                    "daily_rhythm": [
                        {"time": "08:00", "activity": "Gentle Welcome & Morning Cuddle", "icon": "Sun"},
                        {"time": "09:30", "activity": "Sensory Treasure Baskets & Tummy Play", "icon": "Sparkles"},
                        {"time": "11:30", "activity": "Nourishing Purees / Finger Food Lunch", "icon": "Utensils"},
                        {"time": "12:30", "activity": "Peaceful Cot Sleep & Soft Lullabies", "icon": "Moon"},
                        {"time": "15:00", "activity": "Outdoor Pram Stroll & Garden Sounds", "icon": "TreePine"}
                    ],
                    "ratio": "1:3 (High practitioner-to-baby ratio)",
                    "capacity": "12 babies",
                    "settling_approach": "Gentle, parent-paced settling period with tailored comfort routines and assigned Key Person.",
                    "sort_order": 0,
                    "is_active": True
                },
                {
                    "name": "Shining Toddlers Room",
                    "room_code": "toddlers",
                    "age_group": "18 months – 3 years",
                    "accent_color": "#159EAA",
                    "badge_bg": "bg-[#DDF4F2] text-[#087681]",
                    "bg_light": "bg-[#F4FBFA]",
                    "border_color": "border-[#DDF4F2]",
                    "filename": "toddlers_creative_play_1787119138752.jpg",
                    "short_description": "A dynamic, curious environment where energetic little minds explore mark-making, building, movement, and burgeoning self-confidence.",
                    "full_description": "Our toddler space fosters active discovery with child-height resources, tactile sand and water trays, cozy book corners, and creative construction stations. We nurture independence, emotional expression, and joyful peer connections.",
                    "key_features": [
                        "Tactile messy play stations: water, dough, natural clay, and sand",
                        "Low-level open shelving for self-directed toy choices",
                        "Cosy reading teepee and emotional regulation quiet zone",
                        "Toilet training support area with gentle routine encouragement",
                        "Direct secure access to our free-flow garden for physical play"
                    ],
                    "daily_rhythm": [
                        {"time": "08:30", "activity": "Healthy Breakfast & Free Exploration", "icon": "Sun"},
                        {"time": "09:45", "activity": "Messy Art, Water Play & Building Zones", "icon": "Palette"},
                        {"time": "11:00", "activity": "Outdoor Physical Garden Adventures", "icon": "TreePine"},
                        {"time": "12:00", "activity": "Fresh Two-Course Chef Lunch", "icon": "Utensils"},
                        {"time": "13:00", "activity": "Quiet Time, Story Audio & Nap Rest", "icon": "Moon"},
                        {"time": "15:30", "activity": "Music & Movement Circle Time", "icon": "Sparkles"}
                    ],
                    "ratio": "1:4 (Dedicated key-person structure)",
                    "capacity": "16 toddlers",
                    "settling_approach": "Gradual separation with comforting transitional objects and assigned Key Person support.",
                    "sort_order": 1,
                    "is_active": True
                },
                {
                    "name": "Bright Futures Pre-School",
                    "room_code": "preschool",
                    "age_group": "3 years – 5 years",
                    "accent_color": "#F5CB59",
                    "badge_bg": "bg-[#FFF4CF] text-[#8C6B00]",
                    "bg_light": "bg-[#FFFCF0]",
                    "border_color": "border-[#FFF4CF]",
                    "filename": "preschool_collaborative_learning_1787119153619.jpg",
                    "short_description": "Inspiring curious minds with early phonics, foundational mathematics, STEM discovery, expressive art, and confident school readiness.",
                    "full_description": "Our pre-school room empowers children with the skills, resilience, and curiosity needed for school and lifelong learning. Through project-based play, storytelling, and collaborative problem-solving, children blossom into self-assured thinkers.",
                    "key_features": [
                        "Interactive early literacy, phonics, and storytelling stage",
                        "Mathematics investigation tables with weighing scales and counting loose parts",
                        "Imaginative role-play world: doctor surgery, market shop, and home corner",
                        "Science & nature observation station with magnifying glasses and plant seeds",
                        "Independence milestones: self-serving at snack time and coat fastening"
                    ],
                    "daily_rhythm": [
                        {"time": "08:30", "activity": "Breakfast & Collaborative Table Inventions", "icon": "Sun"},
                        {"time": "09:30", "activity": "Phonics & Literacy Circle Time", "icon": "BookOpen"},
                        {"time": "10:30", "activity": "STEM Discovery & Garden Nature Lab", "icon": "Compass"},
                        {"time": "12:00", "activity": "Family Style Dining & Social Etiquette", "icon": "Utensils"},
                        {"time": "13:30", "activity": "Expressive Arts, Music & Drama Workshop", "icon": "Palette"},
                        {"time": "15:30", "activity": "Reflective Circle & Storytime Mastery", "icon": "Heart"}
                    ],
                    "ratio": "1:8 (Qualified Early Years Teachers & Educators)",
                    "capacity": "20 pre-schoolers",
                    "settling_approach": "Confidence-building visits with focus on social peer grouping and classroom independence.",
                    "sort_order": 2,
                    "is_active": True
                }
            ]
            for r_data in rooms_seed_data:
                m_obj = media_map.get(r_data["filename"])
                room_obj = Room(
                    name=r_data["name"],
                    room_code=r_data["room_code"],
                    age_group=r_data["age_group"],
                    short_description=r_data["short_description"],
                    full_description=r_data["full_description"],
                    accent_color=r_data["accent_color"],
                    badge_bg=r_data["badge_bg"],
                    bg_light=r_data["bg_light"],
                    border_color=r_data["border_color"],
                    image_url=m_obj.url if m_obj else f"/uploads/{r_data['filename']}",
                    key_features=r_data["key_features"],
                    daily_rhythm=r_data["daily_rhythm"],
                    ratio=r_data["ratio"],
                    capacity=r_data["capacity"],
                    settling_approach=r_data["settling_approach"],
                    sort_order=r_data["sort_order"],
                    is_active=r_data["is_active"]
                )
                session.add(room_obj)

        fac_count_res = await session.execute(select(Facility).limit(1))
        if not fac_count_res.scalar_one_or_none():
            facilities_seed_data = [
                {
                    "facility_code": "sensory-garden",
                    "title": "Sensory Garden & Nature Play",
                    "tagline": "Secure outdoor natural world discovery",
                    "description": "Our expansive, secure London garden features tactile herb planters, balance stepping logs, mud kitchen, and covered all-weather sensory exploration.",
                    "icon_name": "TreePine",
                    "image_url": "/uploads/nursery_outdoor_nature_1787119181913.jpg",
                    "highlights": ["Organic mud kitchen & herb planters", "Safe shock-absorbing playground turf", "Weather-protected outdoor canopy", "Bug hotels & plant growing beds"],
                    "sort_order": 0,
                    "is_active": True
                },
                {
                    "facility_code": "stem-studio",
                    "title": "Early STEM & Discovery Studio",
                    "tagline": "Interactive mathematics, science & technology",
                    "description": "Light tables, magnifying stations, child-safe microscope tablets, and loose-part construction modules cultivating inquisitive young problem solvers.",
                    "icon_name": "Compass",
                    "image_url": "/uploads/preschool_collaborative_learning_1787119153619.jpg",
                    "highlights": ["Light exploration tables & prisms", "Natural physics & water flow tubes", "Magnetism and geometric tiles", "Interactive storytelling smart board"],
                    "sort_order": 1,
                    "is_active": True
                },
                {
                    "facility_code": "creative-atelier",
                    "title": "Messy Art & Expressive Atelier",
                    "tagline": "Tactile creativity, pottery & colour theory",
                    "description": "Dedicated washable easels, clay pottery stations, sensory water/sand vats, and recycled materials where imagination knows no limits.",
                    "icon_name": "Palette",
                    "image_url": "/uploads/toddlers_creative_play_1787119138752.jpg",
                    "highlights": ["Floor-to-ceiling washable easel walls", "Clay sculpting & tactile play", "Sand & water flumes", "Multicultural musical instruments"],
                    "sort_order": 2,
                    "is_active": True
                },
                {
                    "facility_code": "chef-kitchen",
                    "title": "On-Site Chef & Nutrition Kitchen",
                    "tagline": "Freshly cooked organic nursery dining",
                    "description": "Commercial-grade hygiene kitchen preparing 100% freshly cooked, allergen-controlled lunches, healthy hot morning porridge, and balanced afternoon teas daily.",
                    "icon_name": "Utensils",
                    "image_url": "/uploads/nursery_healthy_meals_1787119197066.jpg",
                    "highlights": ["5-Star Food Hygiene rating", "Zero refined sugars & low sodium", "Strict 14-allergen separation zone", "Daily bespoke weaning preparations"],
                    "sort_order": 3,
                    "is_active": True
                }
            ]
            for f_data in facilities_seed_data:
                fac_obj = Facility(
                    facility_code=f_data["facility_code"],
                    title=f_data["title"],
                    tagline=f_data["tagline"],
                    description=f_data["description"],
                    icon_name=f_data["icon_name"],
                    image_url=f_data["image_url"],
                    highlights=f_data["highlights"],
                    sort_order=f_data["sort_order"],
                    is_active=f_data["is_active"]
                )
                session.add(fac_obj)


        # -------------------------------------------------------------
        # 12. Seed Daily Routine Steps
        # -------------------------------------------------------------
        print("12. Seeding Daily Routine Steps...")
        step_count_res = await session.execute(select(DailyRoutineStep).limit(1))
        if not step_count_res.scalar_one_or_none():
            routine_steps_seed = [
                {
                    "time_window": "07:30 – 08:30",
                    "title": "Warm Welcome & Morning Settling",
                    "description": "Gentle greeting by familiar key practitioners, quiet sensory activities, and a calm transition from home.",
                    "icon_name": "Sun",
                    "room_stage": "all",
                    "sort_order": 0
                },
                {
                    "time_window": "08:30 – 09:00",
                    "title": "Wholesome Breakfast & Hydration",
                    "description": "Nourishing porridge, fresh fruit, wholemeal toast, and milk/water enjoyed together around family-style tables.",
                    "icon_name": "Apple",
                    "room_stage": "all",
                    "sort_order": 1
                },
                {
                    "time_window": "09:00 – 10:15",
                    "title": "Child-Led Play & Discovery Zones",
                    "description": "Children freely explore indoor stations: construction, mark-making, sensory trays, and role-play corners.",
                    "icon_name": "Sparkles",
                    "room_stage": "all",
                    "sort_order": 2
                },
                {
                    "time_window": "10:15 – 10:30",
                    "title": "Morning Snack & Fresh Fruit",
                    "description": "Crunchy seasonal vegetable sticks, fruit slices, and fresh water with self-serving practice for independence.",
                    "icon_name": "Utensils",
                    "room_stage": "all",
                    "sort_order": 3
                },
                {
                    "time_window": "10:30 – 11:45",
                    "title": "Outdoor Garden Adventures & Physical Play",
                    "description": "Mud kitchen exploration, balance courses, nature gardening, trikes, and fresh London air in our secure garden.",
                    "icon_name": "TreePine",
                    "room_stage": "all",
                    "sort_order": 4
                },
                {
                    "time_window": "11:45 – 12:45",
                    "title": "Freshly Prepared Hot Lunch",
                    "description": "A balanced two-course hot lunch cooked daily by our dedicated nursery chef, catering to all dietary requirements.",
                    "icon_name": "Soup",
                    "room_stage": "all",
                    "sort_order": 5
                },
                {
                    "time_window": "12:45 – 14:00",
                    "title": "Rest, Sleep & Quiet Reflection",
                    "description": "Cosy cots with soothing lullabies for sleeping children, and tranquil audiobooks or mindfulness for older learners.",
                    "icon_name": "Moon",
                    "room_stage": "all",
                    "sort_order": 6
                },
                {
                    "time_window": "14:00 – 15:30",
                    "title": "Focused Group Projects & EYFS Exploration",
                    "description": "Practitioner-guided investigations: early phonics, maths games, STEM science wonders, and expressive art.",
                    "icon_name": "Compass",
                    "room_stage": "all",
                    "sort_order": 7
                },
                {
                    "time_window": "15:30 – 16:15",
                    "title": "Afternoon Tea & Nourishment",
                    "description": "Warm savoury tea, vegetable crudités, pitta slices, dips, and fruit to recharge little bodies.",
                    "icon_name": "Coffee",
                    "room_stage": "all",
                    "sort_order": 8
                },
                {
                    "time_window": "16:15 – 18:00",
                    "title": "Stories, Wind-Down & Happy Home Time",
                    "description": "Shared singing, interactive group storytime, reflective recap of the day’s adventures, and parent handovers.",
                    "icon_name": "HeartHandshake",
                    "room_stage": "all",
                    "sort_order": 9
                }
            ]
            for step_data in routine_steps_seed:
                step_obj = DailyRoutineStep(
                    time_window=step_data["time_window"],
                    title=step_data["title"],
                    description=step_data["description"],
                    icon_name=step_data["icon_name"],
                    room_stage=step_data["room_stage"],
                    sort_order=step_data["sort_order"],
                    is_active=True
                )
                session.add(step_obj)


        # -------------------------------------------------------------
        # 13. Seed Fees & Funding Items
        # -------------------------------------------------------------
        print("13. Seeding Fees & Funding Items...")
        fees_count_res = await session.execute(select(FeeFundingItem).limit(1))
        if not fees_count_res.scalar_one_or_none():
            fees_seed_data = [
                {
                    "title": "15 Hours Free Childcare",
                    "subtitle": "Universal and working parent entitlement",
                    "description": "Available for eligible working families with 9-month to 2-year-olds, and universally for all 3 & 4-year-olds in England.",
                    "item_type": "funding",
                    "badge_text": "Government Funded",
                    "icon_name": "Sparkles",
                    "pricing_details": "100% Free Entitlement",
                    "cta_label": "Check Your Eligibility",
                    "cta_url": "https://www.childcarechoices.gov.uk",
                    "features_list": [
                        "Up to 15 hours free per week during term time (38 weeks)",
                        "Option to stretch hours across 51 weeks of the year",
                        "Available from the term following your child reaching eligible age",
                        "Seamless application through our admissions team"
                    ],
                    "sort_order": 0
                },
                {
                    "title": "30 Hours Extended Entitlement",
                    "subtitle": "For eligible working parents of 3 & 4-year-olds",
                    "description": "Double your funded hours to support your family work balance with up to 30 hours funded Early Years education each week.",
                    "item_type": "funding",
                    "badge_text": "Working Parents",
                    "icon_name": "Clock",
                    "pricing_details": "Up to 30 Hours Free",
                    "cta_label": "Apply for 30h Code",
                    "cta_url": "https://www.childcarechoices.gov.uk",
                    "features_list": [
                        "30 funded hours per week term-time or 22+ stretched hours",
                        "Applicable towards full-day nursery attendance",
                        "Combines with employer Tax-Free Childcare savings",
                        "Nutritious freshly cooked meals and snacks included"
                    ],
                    "sort_order": 1
                },
                {
                    "title": "Tax-Free Childcare & Universal Credit",
                    "subtitle": "Save up to £2,000 per child every year",
                    "description": "For every £8 you pay into your online Tax-Free Childcare account, the government pays an extra £2 directly towards fees.",
                    "item_type": "support",
                    "badge_text": "Government Support",
                    "icon_name": "ShieldCheck",
                    "pricing_details": "20% Government Top-Up",
                    "cta_label": "Learn More on Gov.uk",
                    "cta_url": "https://www.gov.uk/tax-free-childcare",
                    "features_list": [
                        "Up to £500 every 3 months (£2,000/year) per child",
                        "Up to £4,000/year for children with disabilities",
                        "Compatible with Childcare Vouchers & Universal Credit",
                        "Quick electronic settlement to our nursery"
                    ],
                    "sort_order": 2
                },
                {
                    "title": "Standard Nursery Session Fees",
                    "subtitle": "Transparent, all-inclusive pricing structure",
                    "description": "Flexible options for full-time and part-time nursery care tailored to your family working schedules.",
                    "item_type": "fee",
                    "badge_text": "All-Inclusive",
                    "icon_name": "Calendar",
                    "pricing_details": "Competitive London Rates",
                    "cta_label": "Request Detailed Fee Sheet",
                    "cta_url": "#book-a-tour",
                    "features_list": [
                        "Full Day: 07:30 – 18:00 (Includes breakfast, lunch & tea)",
                        "Morning Session: 07:30 – 12:30 (Includes breakfast & lunch)",
                        "Afternoon Session: 13:00 – 18:00 (Includes afternoon tea & snack)",
                        "Sibling discounts for second and subsequent children"
                    ],
                    "sort_order": 3
                },
                {
                    "title": "What's Always Included with Every Place",
                    "subtitle": "Zero hidden extras for complete peace of mind",
                    "description": "We believe in straightforward, supportive care without unexpected supply charges or hidden fees.",
                    "item_type": "included",
                    "badge_text": "Full Package",
                    "icon_name": "HeartHandshake",
                    "pricing_details": "No Hidden Costs",
                    "cta_label": "Enquire for Place",
                    "cta_url": "#admissions",
                    "features_list": [
                        "All organic & fresh meals cooked on-site by our dedicated chef",
                        "Nappies, hypoallergenic wipes, and diaper creams supplied",
                        "Parent app with real-time photo & developmental tracking",
                        "All EYFS workshops, visiting music specialists, and garden trips"
                    ],
                    "sort_order": 4
                }
            ]
            for fee_data in fees_seed_data:
                fee_obj = FeeFundingItem(
                    title=fee_data["title"],
                    subtitle=fee_data["subtitle"],
                    description=fee_data["description"],
                    item_type=fee_data["item_type"],
                    badge_text=fee_data["badge_text"],
                    icon_name=fee_data["icon_name"],
                    pricing_details=fee_data["pricing_details"],
                    cta_label=fee_data["cta_label"],
                    cta_url=fee_data["cta_url"],
                    features_list=fee_data["features_list"],
                    sort_order=fee_data["sort_order"],
                    is_visible=True,
                    is_published=True
                )
                session.add(fee_obj)

        # -------------------------------------------------------------
        # 14. Seed Testimonials, FAQs, News, Policies, EYFS, Team, Safeguarding
        # -------------------------------------------------------------
        print("14. Seeding Testimonials, FAQs, News, Policies, EYFS & Team...")
        # Testimonials
        t_res = await session.execute(select(Testimonial).limit(1))
        if not t_res.scalar_one_or_none():
            test_data = [
                {
                    "parent_quote": "Sending our daughter to Falgoon Little Star has been the best decision for our family. The warmth and care of her key worker made the transition effortless. She comes home singing new songs and beaming with confidence every single afternoon.",
                    "child_stage": "Maya (Toddlers Room, 2.5 yrs)",
                    "location": "London Family",
                    "family_note": "Enrolled for 18 months",
                    "rating": 5,
                    "sort_order": 0
                },
                {
                    "parent_quote": "The pre-school team is simply outstanding. The focus on early phonics, STEM curiosity, and outdoor play prepared our son brilliantly for primary school. He is inquisitive, empathetic, and genuinely loves learning.",
                    "child_stage": "Lucas (Pre-School Room, 4 yrs)",
                    "location": "Local Parent",
                    "family_note": "Graduating to Reception 2026",
                    "rating": 5,
                    "sort_order": 1
                },
                {
                    "parent_quote": "As first-time parents returning to full-time work, we were so nervous about leaving our 7-month-old. The baby room team made us feel like extended family. The daily app updates and photos bring us huge peace of mind.",
                    "child_stage": "Noah (Baby Room, 11 months)",
                    "location": "Working London Parents",
                    "family_note": "Enrolled for 4 months",
                    "rating": 5,
                    "sort_order": 2
                }
            ]
            for td in test_data:
                session.add(Testimonial(
                    parent_quote=td["parent_quote"],
                    child_stage=td["child_stage"],
                    family_note=td["family_note"],
                    location=td["location"],
                    rating=td["rating"],
                    sort_order=td["sort_order"],
                    is_active=True
                ))

        # FAQs
        faq_res = await session.execute(select(FAQ).limit(1))
        if not faq_res.scalar_one_or_none():
            faq_defaults = [
                {"q": "What are your standard opening hours and session times?", "a": "We operate Monday to Friday with full-day sessions (07:30 to 18:00), morning sessions (07:30 to 12:30), and afternoon sessions (13:00 to 18:00), 51 weeks a year.", "cat": "general", "sort": 0},
                {"q": "How does the settling-in transition work for new children?", "a": "We operate a compassionate, phased settling-in policy tailored to each child and family. This typically begins with short 1-hour parent-accompanied visits, extending gradually to full-day comfort.", "cat": "settling", "sort": 1},
                {"q": "Are government-funded childcare hours accepted at the nursery?", "a": "Yes! We support eligible UK government-funded childcare schemes including 15-hour funding for eligible working parents of 9-month-olds and 2-year-olds, and 15/30 hours for 3 & 4-year-olds.", "cat": "fees", "sort": 2},
                {"q": "How are dietary requirements, food allergies, and weanings managed?", "a": "Our on-site nursery chef prepares freshly balanced meals with strict allergen controls. All individual dietary preferences and allergy plans are registered and strictly monitored.", "cat": "health", "sort": 3}
            ]
            for f in faq_defaults:
                session.add(FAQ(
                    question=f["q"],
                    answer=f["a"],
                    category=f["cat"],
                    sort_order=f["sort"],
                    is_active=True
                ))

        # News Posts
        news_res = await session.execute(select(NewsPost).limit(1))
        if not news_res.scalar_one_or_none():
            news_defaults = [
                {
                    "title": "Spring Nature Exploration in our Sensory Garden",
                    "slug": "spring-nature-exploration-sensory-garden",
                    "excerpt": "Children across all rooms have begun planting sunflower seedlings, observing caterpillars, and enjoying our new mud kitchen flumes.",
                    "content": "Spring is our favourite time of the year! Our children have been actively investigating life cycles, measuring plant growth, and engaging in collaborative sensory gardening.",
                    "tag": "Outdoor Learning",
                    "read_time": "3 min read",
                    "image_url": "/uploads/nursery_outdoor_nature_1787119181913.jpg",
                    "publish_date": "March 2026",
                    "is_published": True,
                    "sort_order": 0
                },
                {
                    "title": "Early Years STEM: Cultivating Confident Thinkers",
                    "slug": "early-years-stem-cultivating-confident-thinkers",
                    "excerpt": "Discover how our Montessori-inspired numeracy and science stations foster genuine curiosity and foundational school readiness.",
                    "content": "Through open-ended experimentation with balance scales, water density, and geometric construction, children build resilience and analytical skills.",
                    "tag": "Curriculum",
                    "read_time": "4 min read",
                    "image_url": "/uploads/preschool_collaborative_learning_1787119153619.jpg",
                    "publish_date": "February 2026",
                    "is_published": True,
                    "sort_order": 1
                }
            ]
            for np in news_defaults:
                session.add(NewsPost(
                    title=np["title"],
                    slug=np["slug"],
                    excerpt=np["excerpt"],
                    content=np["content"],
                    tag=np["tag"],
                    read_time=np["read_time"],
                    image_url=np["image_url"],
                    publish_date=np["publish_date"],
                    is_published=np["is_published"],
                    sort_order=np["sort_order"]
                ))

        # Policies
        pol_res = await session.execute(select(Policy).limit(1))
        if not pol_res.scalar_one_or_none():
            pols = [
                {"title": "Safeguarding & Child Protection Policy", "cat": "Safeguarding & Welfare", "desc": "Comprehensive protocols detailing our statutory duties, DBS vetting standards, multi-agency cooperation, and emotional wellbeing procedures.", "sort": 0},
                {"title": "Health, Safety & Emergency Procedures", "cat": "Health & Safety", "desc": "Guidelines on hygiene, daily risk assessments, paediatric first-aid availability, fire drills, and secure building access.", "sort": 1},
                {"title": "Food Safety, Allergens & Nutrition Policy", "cat": "Health & Nutrition", "desc": "Standards for fresh meal preparation, 14 major allergen management, safe weaning, hydration, and positive dining routines.", "sort": 2},
                {"title": "Admissions, Fees & Funding Terms", "cat": "Admissions & Administration", "desc": "Clear information regarding booking fees, registration processes, notice periods, funded hours administration, and payments.", "sort": 3}
            ]
            for p in pols:
                session.add(Policy(
                    title=p["title"],
                    category=p["cat"],
                    description=p["desc"],
                    last_reviewed="2026/2027 Academic Year",
                    pdf_url="",
                    is_active=True,
                    sort_order=p["sort"]
                ))

        # EYFS Areas
        eyfs_res = await session.execute(select(EYFSArea).limit(1))
        if not eyfs_res.scalar_one_or_none():
            eyfs_defaults = [
                {
                    "code": "psed",
                    "title": "Personal, Social & Emotional Development",
                    "category": "Prime Area",
                    "description": "Building self-confidence, forming warm friendships, understanding emotions, and developing empathetic social bonds.",
                    "examples": ["Emotion cards & calm teepees", "Collaborative turn-taking games", "Key Person attachment routines"],
                    "icon_name": "Heart",
                    "color": "#F27D88",
                    "sort_order": 0
                },
                {
                    "code": "cl",
                    "title": "Communication & Language",
                    "category": "Prime Area",
                    "description": "Expanding rich vocabulary, active listening during story circles, and confident verbal self-expression.",
                    "examples": ["Interactive storybook discussions", "Rhyme & song circle sessions", "Role-play dramatic dialogues"],
                    "icon_name": "MessageCircle",
                    "color": "#159EAA",
                    "sort_order": 1
                },
                {
                    "code": "pd",
                    "title": "Physical Development",
                    "category": "Prime Area",
                    "description": "Nurturing fine motor pencil/tool grips and gross motor coordination through outdoor climbing and movement.",
                    "examples": ["Mud kitchen & clay modeling", "Balance beams & garden trikes", "Independent coat and shoe fastening"],
                    "icon_name": "Activity",
                    "color": "#3D9970",
                    "sort_order": 2
                },
                {
                    "code": "lit",
                    "title": "Literacy & Early Phonics",
                    "category": "Specific Area",
                    "description": "Fostering an enduring love of books, phonemic sound awareness, mark-making, and early reading confidence.",
                    "examples": ["Letter-sound tactile hunts", "Cozy library nook exploration", "Child-authored picture storyboards"],
                    "icon_name": "BookOpen",
                    "color": "#F5CB59",
                    "sort_order": 3
                },
                {
                    "code": "math",
                    "title": "Mathematics & Spatial Reasoning",
                    "category": "Specific Area",
                    "description": "Exploring numbers, quantities, patterns, spatial relationships, and tactile weighing scales.",
                    "examples": ["Loose parts pattern sorting", "Measuring ingredients for cooking", "Geometric wooden block architecture"],
                    "icon_name": "Calculator",
                    "color": "#FF851B",
                    "sort_order": 4
                },
                {
                    "code": "utw",
                    "title": "Understanding the World",
                    "category": "Specific Area",
                    "description": "Investigating nature, multicultural traditions, life cycles, and introductory science experiments.",
                    "examples": ["Seed planting in sensory garden", "Magnifying glass bug observations", "Multicultural festival celebrations"],
                    "icon_name": "Globe",
                    "color": "#39CCCC",
                    "sort_order": 5
                },
                {
                    "code": "ead",
                    "title": "Expressive Arts & Design",
                    "category": "Specific Area",
                    "description": "Unleashing creative imagination through painting, clay sculpting, dramatic role-play, and rhythmic music.",
                    "examples": ["Washable easel wall painting", "Percussion & dance workshops", "Open-ended costume role-play"],
                    "icon_name": "Palette",
                    "color": "#B10DC9",
                    "sort_order": 6
                }
            ]
            for ea in eyfs_defaults:
                session.add(EYFSArea(
                    code=ea["code"],
                    title=ea["title"],
                    category=ea["category"],
                    description=ea["description"],
                    examples=ea["examples"],
                    icon_name=ea["icon_name"],
                    color=ea["color"],
                    sort_order=ea["sort_order"],
                    is_active=True
                ))

        # Safeguarding Pillars
        sg_res = await session.execute(select(SafeguardingPillar).limit(1))
        if not sg_res.scalar_one_or_none():
            sg_defaults = [
                {
                    "title": "Enhanced DBS & Safer Recruitment",
                    "description": "All staff undergo rigorous background screening, identity verifications, barred list checks, and reference validations.",
                    "icon_name": "ShieldCheck",
                    "highlights": ["100% Enhanced DBS vetted staff", "Designated Safeguarding Lead on-site", "Regular refresher welfare training"],
                    "sort_order": 0
                },
                {
                    "title": "Paediatric First Aid & Health",
                    "description": "Qualified first-aiders present in every room and on all outdoor garden sessions at all times.",
                    "icon_name": "Cross",
                    "highlights": ["12-hour Paediatric First Aid certified", "Daily sanitisation & air purification", "Registered emergency action protocols"],
                    "sort_order": 1
                },
                {
                    "title": "Secure Access & Door Entry",
                    "description": "Multi-layer biometric/fob access control, strict photo ID password protocols for parental pickups, and CCTV perimeter monitoring.",
                    "icon_name": "Lock",
                    "highlights": ["Secure electronic visitor register", "Password-protected authorized pickup", "Continuous building entry surveillance"],
                    "sort_order": 2
                }
            ]
            for sg in sg_defaults:
                session.add(SafeguardingPillar(
                    title=sg["title"],
                    description=sg["description"],
                    icon_name=sg["icon_name"],
                    highlights=sg["highlights"],
                    sort_order=sg["sort_order"],
                    is_active=True
                ))

        # Team Member Roles
        team_res = await session.execute(select(TeamMemberRole).limit(1))
        if not team_res.scalar_one_or_none():
            team_defaults = [
                {
                    "role_title": "Nursery Manager & Designated Safeguarding Lead",
                    "category": "Leadership",
                    "qualification_focus": "BA (Hons) Early Childhood Studies, Level 5 Early Years Management",
                    "responsibilities": ["Overall pedagogical vision", "Parent liaison and admissions", "Statutory safeguarding compliance"],
                    "philosophy": "Creating an atmosphere of warmth, respect, and boundless curiosity where every child thrives.",
                    "sort_order": 0
                },
                {
                    "role_title": "Early Years Teacher (EYTS)",
                    "category": "Pre-School & STEM",
                    "qualification_focus": "Early Years Teacher Status (EYTS), Montessori Certified",
                    "responsibilities": ["Pre-school phonics & numeracy curriculum", "Primary school transition guidance", "STEM & creative workshop lead"],
                    "philosophy": "Inspiring inquisitive minds with project-based discovery and collaborative confidence.",
                    "sort_order": 1
                },
                {
                    "role_title": "Room Leader – Little Stars Baby Sanctuary",
                    "category": "Baby Care",
                    "qualification_focus": "NVQ Level 3 in Children's Care, Learning & Development",
                    "responsibilities": ["Infant sensory exploration", "Tailored sleep and feeding routines", "Key Person bond management"],
                    "philosophy": "Providing a peaceful, loving extension of home with responsive and gentle care.",
                    "sort_order": 2
                },
                {
                    "role_title": "Dedicated Nursery Head Chef",
                    "category": "Nutrition & Operations",
                    "qualification_focus": "Level 3 Food Hygiene & Safety, Early Childhood Nutrition Specialist",
                    "responsibilities": ["Fresh daily meal preparation", "Strict 14-allergen safety monitoring", "Seasonal menu planning"],
                    "philosophy": "Fueling energetic young bodies with vibrant, wholesome, and delicious fresh foods.",
                    "sort_order": 3
                }
            ]
            for tm in team_defaults:
                session.add(TeamMemberRole(
                    role_title=tm["role_title"],
                    category=tm["category"],
                    qualification_focus=tm["qualification_focus"],
                    responsibilities=tm["responsibilities"],
                    philosophy=tm["philosophy"],
                    sort_order=tm["sort_order"],
                    is_active=True
                ))

        # Commit everything cleanly
        await session.commit()
        print("✅ Database seeding completed successfully with RBAC, sample users, media, rooms, routines, fees, gallery, and dynamic CMS configuration!")

if __name__ == "__main__":
    asyncio.run(seed_database())
