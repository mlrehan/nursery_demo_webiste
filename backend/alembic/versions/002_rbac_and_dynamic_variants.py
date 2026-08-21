"""RBAC and dynamic layout variants schema extension

Revision ID: 002_rbac_and_dynamic_variants
Revises: 001_initial_schema
Create Date: 2026-08-19 01:00:00.000000

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = '002_rbac_and_dynamic_variants'
down_revision = '001_initial_schema'
branch_labels = None
depends_on = None

def upgrade() -> None:
    # 1. Roles table
    op.create_table(
        'roles',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('name', sa.String(50), nullable=False, unique=True),
        sa.Column('display_name', sa.String(100), nullable=False),
        sa.Column('description', sa.Text(), nullable=False, server_default=''),
        sa.Column('is_system', sa.Boolean(), nullable=False, server_default='false'),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )
    op.create_index('ix_roles_name', 'roles', ['name'], unique=True)

    # 2. Permissions table
    op.create_table(
        'permissions',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('name', sa.String(100), nullable=False, unique=True),
        sa.Column('display_name', sa.String(150), nullable=False),
        sa.Column('category', sa.String(100), nullable=False, server_default='General'),
        sa.Column('description', sa.Text(), nullable=False, server_default=''),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )
    op.create_index('ix_permissions_name', 'permissions', ['name'], unique=True)
    op.create_index('ix_permissions_category', 'permissions', ['category'], unique=False)

    # 3. Role Permissions Join Table
    op.create_table(
        'role_permissions',
        sa.Column('role_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('roles.id', ondelete='CASCADE'), primary_key=True),
        sa.Column('permission_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('permissions.id', ondelete='CASCADE'), primary_key=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False)
    )

    # 4. Announcements table
    op.create_table(
        'announcements',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('title', sa.String(255), nullable=False, server_default='Nursery Announcement'),
        sa.Column('message', sa.Text(), nullable=False),
        sa.Column('badge_text', sa.String(100), nullable=False, server_default='London Day Nursery'),
        sa.Column('link_url', sa.String(255), nullable=False, server_default=''),
        sa.Column('link_label', sa.String(100), nullable=False, server_default='Learn More'),
        sa.Column('is_external', sa.Boolean(), nullable=False, server_default='false'),
        sa.Column('bg_color', sa.String(50), nullable=False, server_default='#FFF4CF'),
        sa.Column('text_color', sa.String(50), nullable=False, server_default='#263638'),
        sa.Column('icon_name', sa.String(50), nullable=False, server_default='Sparkles'),
        sa.Column('is_dismissible', sa.Boolean(), nullable=False, server_default='true'),
        sa.Column('is_active', sa.Boolean(), nullable=False, server_default='true'),
        sa.Column('priority', sa.Integer(), nullable=False, server_default='1'),
        sa.Column('version', sa.Integer(), nullable=False, server_default='1'),
        sa.Column('start_date', sa.DateTime(timezone=True), nullable=True),
        sa.Column('end_date', sa.DateTime(timezone=True), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )

    # 5. Extend and migrate users table role column
    op.execute("ALTER TABLE users ALTER COLUMN role DROP DEFAULT;")
    op.execute("ALTER TABLE users ALTER COLUMN role TYPE VARCHAR(50) USING role::text;")
    op.execute("ALTER TABLE users ALTER COLUMN role DROP NOT NULL;")
    op.execute("ALTER TABLE users ALTER COLUMN role SET DEFAULT 'guardian';")
    op.add_column('users', sa.Column('role_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('roles.id', ondelete='SET NULL'), nullable=True))
    op.add_column('users', sa.Column('phone', sa.String(100), nullable=False, server_default=''))
    op.add_column('users', sa.Column('avatar_url', sa.String(500), nullable=False, server_default=''))
    op.add_column('users', sa.Column('profile_details', postgresql.JSONB(astext_type=sa.Text()), nullable=False, server_default='{}'))

    # 6. Extend page_sections table
    op.add_column('page_sections', sa.Column('variant', sa.String(100), nullable=False, server_default='default'))
    op.add_column('page_sections', sa.Column('items', postgresql.JSONB(astext_type=sa.Text()), nullable=False, server_default='[]'))
    op.add_column('page_sections', sa.Column('status', sa.String(50), nullable=False, server_default='published'))

    # 7. Extend site_settings table
    op.add_column('site_settings', sa.Column('logo_url', sa.String(500), nullable=False, server_default=''))
    op.add_column('site_settings', sa.Column('favicon_url', sa.String(500), nullable=False, server_default=''))
    op.add_column('site_settings', sa.Column('header_variant', sa.String(100), nullable=False, server_default='default'))
    op.add_column('site_settings', sa.Column('header_sticky', sa.Boolean(), nullable=False, server_default='true'))
    op.add_column('site_settings', sa.Column('header_cta_label', sa.String(100), nullable=False, server_default='Book a Tour'))
    op.add_column('site_settings', sa.Column('header_cta_url', sa.String(255), nullable=False, server_default='#book-a-tour'))
    op.add_column('site_settings', sa.Column('header_bg', sa.String(100), nullable=False, server_default='#FFFDF8'))
    op.add_column('site_settings', sa.Column('header_text_color', sa.String(100), nullable=False, server_default='#263638'))
    op.add_column('site_settings', sa.Column('footer_variant', sa.String(100), nullable=False, server_default='default'))
    op.add_column('site_settings', sa.Column('footer_bg', sa.String(100), nullable=False, server_default='#087681'))
    op.add_column('site_settings', sa.Column('footer_text_color', sa.String(100), nullable=False, server_default='#FFFFFF'))
    op.add_column('site_settings', sa.Column('footer_copyright', sa.String(255), nullable=False, server_default='© 2026 Falgoon Little Star Nursery. All Rights Reserved.'))
    op.add_column('site_settings', sa.Column('footer_columns', postgresql.JSONB(astext_type=sa.Text()), nullable=False, server_default='[]'))

    # 8. Extend theme_settings table
    op.add_column('theme_settings', sa.Column('color_surface', sa.String(50), nullable=False, server_default='#FFFFFF'))
    op.add_column('theme_settings', sa.Column('section_spacing', sa.String(50), nullable=False, server_default='5rem'))
    op.add_column('theme_settings', sa.Column('card_shadow', sa.String(100), nullable=False, server_default='0 10px 25px -5px rgba(21, 158, 170, 0.08)'))


def downgrade() -> None:
    # Reverse additions
    op.drop_column('theme_settings', 'card_shadow')
    op.drop_column('theme_settings', 'section_spacing')
    op.drop_column('theme_settings', 'color_surface')

    op.drop_column('site_settings', 'footer_columns')
    op.drop_column('site_settings', 'footer_copyright')
    op.drop_column('site_settings', 'footer_text_color')
    op.drop_column('site_settings', 'footer_bg')
    op.drop_column('site_settings', 'footer_variant')
    op.drop_column('site_settings', 'header_text_color')
    op.drop_column('site_settings', 'header_bg')
    op.drop_column('site_settings', 'header_cta_url')
    op.drop_column('site_settings', 'header_cta_label')
    op.drop_column('site_settings', 'header_sticky')
    op.drop_column('site_settings', 'header_variant')
    op.drop_column('site_settings', 'favicon_url')
    op.drop_column('site_settings', 'logo_url')

    op.drop_column('page_sections', 'status')
    op.drop_column('page_sections', 'items')
    op.drop_column('page_sections', 'variant')

    op.drop_column('users', 'profile_details')
    op.drop_column('users', 'avatar_url')
    op.drop_column('users', 'phone')
    op.drop_column('users', 'role_id')

    op.drop_table('announcements')
    op.drop_table('role_permissions')
    op.drop_table('permissions')
    op.drop_table('roles')
