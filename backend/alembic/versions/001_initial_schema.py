"""Initial complete CMS database schema

Revision ID: 001_initial_schema
Revises: 
Create Date: 2026-08-19 00:00:00.000000

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = '001_initial_schema'
down_revision = None
branch_labels = None
depends_on = None

def upgrade() -> None:
    # 1. Users table
    op.create_table(
        'users',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('email', sa.String(255), nullable=False, unique=True),
        sa.Column('hashed_password', sa.String(255), nullable=False),
        sa.Column('full_name', sa.String(255), nullable=False),
        sa.Column('role', sa.Enum('super_admin', 'admin', 'editor', name='userrole'), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )
    op.create_index('ix_users_email', 'users', ['email'], unique=True)

    # 2. Site Settings table
    op.create_table(
        'site_settings',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('business_name', sa.String(255), nullable=False),
        sa.Column('tagline', sa.String(255), nullable=False),
        sa.Column('location_area', sa.String(255), nullable=False),
        sa.Column('city', sa.String(255), nullable=False),
        sa.Column('country', sa.String(255), nullable=False),
        sa.Column('age_range', sa.String(100), nullable=False),
        sa.Column('opening_hours_description', sa.Text(), nullable=False),
        sa.Column('opening_hours_days', sa.String(255), nullable=False),
        sa.Column('contact_email', sa.String(255), nullable=False),
        sa.Column('contact_phone', sa.String(100), nullable=False),
        sa.Column('transport_info', sa.Text(), nullable=False),
        sa.Column('funded_hours_summary', sa.Text(), nullable=False),
        sa.Column('tax_free_childcare_info', sa.Text(), nullable=False),
        sa.Column('social_links', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('meta_title', sa.String(255), nullable=False),
        sa.Column('meta_description', sa.Text(), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    # 3. Theme Settings table
    op.create_table(
        'theme_settings',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('theme_name', sa.String(100), nullable=False),
        sa.Column('color_primary', sa.String(50), nullable=False),
        sa.Column('color_primary_dark', sa.String(50), nullable=False),
        sa.Column('color_secondary', sa.String(50), nullable=False),
        sa.Column('color_accent_coral', sa.String(50), nullable=False),
        sa.Column('color_accent_mint', sa.String(50), nullable=False),
        sa.Column('color_background', sa.String(50), nullable=False),
        sa.Column('color_text', sa.String(50), nullable=False),
        sa.Column('color_text_muted', sa.String(50), nullable=False),
        sa.Column('font_heading', sa.String(100), nullable=False),
        sa.Column('font_body', sa.String(100), nullable=False),
        sa.Column('radius_card', sa.String(50), nullable=False),
        sa.Column('radius_button', sa.String(50), nullable=False),
        sa.Column('container_max_width', sa.String(50), nullable=False),
        sa.Column('extra_tokens', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    # 4. Pages & Page Sections table
    op.create_table(
        'pages',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('slug', sa.String(255), nullable=False, unique=True),
        sa.Column('meta_title', sa.String(255), nullable=True),
        sa.Column('meta_description', sa.Text(), nullable=True),
        sa.Column('is_published', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )
    op.create_index('ix_pages_slug', 'pages', ['slug'], unique=True)

    op.create_table(
        'page_sections',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('page_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('pages.id', ondelete='CASCADE'), nullable=False),
        sa.Column('section_key', sa.String(100), nullable=False),
        sa.Column('section_type', sa.String(100), nullable=False),
        sa.Column('title', sa.String(255), nullable=True),
        sa.Column('subtitle', sa.String(255), nullable=True),
        sa.Column('badge', sa.String(100), nullable=True),
        sa.Column('content', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('cta', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('settings', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('is_visible', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )
    op.create_index('ix_page_sections_key', 'page_sections', ['section_key'])

    # 5. Navigation items table
    op.create_table(
        'navigation_items',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('label', sa.String(100), nullable=False),
        sa.Column('target_id', sa.String(100), nullable=False),
        sa.Column('url', sa.String(255), nullable=False, default=""),
        sa.Column('badge', sa.String(50), nullable=True),
        sa.Column('location', sa.String(50), nullable=False, default="header"),
        sa.Column('parent_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('navigation_items.id', ondelete='CASCADE'), nullable=True),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('is_visible', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    # 6. Media Items table
    op.create_table(
        'media_items',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('filename', sa.String(255), nullable=False),
        sa.Column('original_name', sa.String(255), nullable=False),
        sa.Column('file_path', sa.String(500), nullable=False),
        sa.Column('url', sa.String(500), nullable=False),
        sa.Column('mime_type', sa.String(100), nullable=False),
        sa.Column('file_size_bytes', sa.Integer(), nullable=False, default=0),
        sa.Column('alt_text', sa.String(255), nullable=False, default=""),
        sa.Column('title', sa.String(255), nullable=False, default=""),
        sa.Column('category', sa.String(100), nullable=False, default="general"),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    # 7. Rooms & Facilities tables
    op.create_table(
        'rooms',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('room_code', sa.String(50), nullable=False, unique=True),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('age_group', sa.String(100), nullable=False),
        sa.Column('short_description', sa.Text(), nullable=False),
        sa.Column('full_description', sa.Text(), nullable=False),
        sa.Column('accent_color', sa.String(50), nullable=False),
        sa.Column('badge_bg', sa.String(100), nullable=False),
        sa.Column('bg_light', sa.String(100), nullable=False),
        sa.Column('border_color', sa.String(100), nullable=False),
        sa.Column('image_url', sa.String(500), nullable=False, default=""),
        sa.Column('key_features', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('daily_rhythm', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('ratio', sa.String(50), nullable=False, default="1:3"),
        sa.Column('capacity', sa.String(50), nullable=False, default="12 children"),
        sa.Column('settling_approach', sa.Text(), nullable=False, default=""),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )
    op.create_index('ix_rooms_code', 'rooms', ['room_code'], unique=True)

    op.create_table(
        'facilities',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('facility_code', sa.String(50), nullable=False, unique=True),
        sa.Column('title', sa.String(100), nullable=False),
        sa.Column('tagline', sa.String(100), nullable=False, default=""),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('icon_name', sa.String(50), nullable=False, default="Sparkles"),
        sa.Column('image_url', sa.String(500), nullable=False, default=""),
        sa.Column('highlights', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    # 8. EYFS, Daily Routines, Safeguarding, Team tables
    op.create_table(
        'eyfs_areas',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('code', sa.String(50), nullable=False, unique=True),
        sa.Column('title', sa.String(100), nullable=False),
        sa.Column('category', sa.String(50), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('examples', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('icon_name', sa.String(50), nullable=False),
        sa.Column('color', sa.String(50), nullable=False),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    op.create_table(
        'daily_routines',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('time_window', sa.String(50), nullable=False),
        sa.Column('title', sa.String(100), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('icon_name', sa.String(50), nullable=False),
        sa.Column('room_stage', sa.String(50), nullable=False, default="all"),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    op.create_table(
        'safeguarding_pillars',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('title', sa.String(100), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('icon_name', sa.String(50), nullable=False),
        sa.Column('highlights', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    op.create_table(
        'team_roles',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('role_title', sa.String(100), nullable=False),
        sa.Column('category', sa.String(50), nullable=False),
        sa.Column('qualification_focus', sa.String(255), nullable=False),
        sa.Column('responsibilities', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('philosophy', sa.Text(), nullable=False),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    # 9. Testimonials, FAQs, News, Policies tables
    op.create_table(
        'testimonials',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('parent_quote', sa.Text(), nullable=False),
        sa.Column('child_stage', sa.String(100), nullable=False),
        sa.Column('family_note', sa.String(100), nullable=False),
        sa.Column('location', sa.String(100), nullable=False),
        sa.Column('rating', sa.Integer(), nullable=False, default=5),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    op.create_table(
        'faqs',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('category', sa.String(50), nullable=False),
        sa.Column('question', sa.String(255), nullable=False),
        sa.Column('answer', sa.Text(), nullable=False),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    op.create_table(
        'news_posts',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('slug', sa.String(255), nullable=False, unique=True),
        sa.Column('excerpt', sa.Text(), nullable=False),
        sa.Column('content', sa.Text(), nullable=False, default=""),
        sa.Column('tag', sa.String(50), nullable=False),
        sa.Column('read_time', sa.String(50), nullable=False),
        sa.Column('image_url', sa.String(500), nullable=False, default=""),
        sa.Column('publish_date', sa.String(50), nullable=False),
        sa.Column('is_published', sa.Boolean(), nullable=False, default=True),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    op.create_table(
        'policies',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('category', sa.String(100), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('last_reviewed', sa.String(50), nullable=False),
        sa.Column('pdf_url', sa.String(500), nullable=False, default=""),
        sa.Column('sort_order', sa.Integer(), nullable=False, default=0),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    # 10. Form Submissions tables
    op.create_table(
        'enquiries',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('name', sa.String(255), nullable=False),
        sa.Column('email', sa.String(255), nullable=False),
        sa.Column('phone', sa.String(100), nullable=False, default=""),
        sa.Column('enquiry_type', sa.String(100), nullable=False),
        sa.Column('child_age', sa.String(100), nullable=False, default=""),
        sa.Column('message', sa.Text(), nullable=False),
        sa.Column('status', sa.String(50), nullable=False, default="new"),
        sa.Column('notes', sa.Text(), nullable=False, default=""),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    op.create_table(
        'tour_requests',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('parent_name', sa.String(255), nullable=False),
        sa.Column('email', sa.String(255), nullable=False),
        sa.Column('phone', sa.String(100), nullable=False),
        sa.Column('child_age', sa.String(100), nullable=False, default=""),
        sa.Column('child_stage', sa.String(100), nullable=False),
        sa.Column('preferred_date', sa.String(100), nullable=False),
        sa.Column('preferred_time', sa.String(100), nullable=False),
        sa.Column('notes', sa.Text(), nullable=False, default=""),
        sa.Column('status', sa.String(50), nullable=False, default="new"),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    op.create_table(
        'registration_requests',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('parent_name', sa.String(255), nullable=False),
        sa.Column('email', sa.String(255), nullable=False),
        sa.Column('phone', sa.String(100), nullable=False),
        sa.Column('postcode', sa.String(50), nullable=False, default=""),
        sa.Column('child_first_name', sa.String(100), nullable=False),
        sa.Column('child_dob_or_age', sa.String(100), nullable=False),
        sa.Column('desired_start_date', sa.String(100), nullable=False),
        sa.Column('days_needed', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('care_pattern', sa.String(100), nullable=False),
        sa.Column('funding_interest', sa.Boolean(), nullable=False, default=False),
        sa.Column('message', sa.Text(), nullable=False, default=""),
        sa.Column('status', sa.String(50), nullable=False, default="new"),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

def downgrade() -> None:
    op.drop_table('registration_requests')
    op.drop_table('tour_requests')
    op.drop_table('enquiries')
    op.drop_table('policies')
    op.drop_table('news_posts')
    op.drop_table('faqs')
    op.drop_table('testimonials')
    op.drop_table('team_roles')
    op.drop_table('safeguarding_pillars')
    op.drop_table('daily_routines')
    op.drop_table('eyfs_areas')
    op.drop_table('facilities')
    op.drop_table('rooms')
    op.drop_table('media_items')
    op.drop_table('navigation_items')
    op.drop_table('page_sections')
    op.drop_table('pages')
    op.drop_table('theme_settings')
    op.drop_table('site_settings')
    op.drop_table('users')
    op.execute('DROP TYPE IF EXISTS userrole')
