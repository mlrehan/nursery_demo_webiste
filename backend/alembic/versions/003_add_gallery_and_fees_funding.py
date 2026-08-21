"""Add gallery_items and fee_funding_items tables

Revision ID: 003_add_gallery_and_fees_funding
Revises: 002_rbac_and_dynamic_variants
Create Date: 2026-08-19 02:00:00.000000

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = '003_add_gallery_and_fees_funding'
down_revision = '002_rbac_and_dynamic_variants'
branch_labels = None
depends_on = None

def upgrade() -> None:
    # 1. Gallery Items table
    op.create_table(
        'gallery_items',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('media_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('media_items.id', ondelete='SET NULL'), nullable=True),
        sa.Column('image_url', sa.String(500), nullable=False, server_default=''),
        sa.Column('title', sa.String(255), nullable=False, server_default=''),
        sa.Column('caption', sa.Text(), nullable=False, server_default=''),
        sa.Column('alt_text', sa.String(255), nullable=False, server_default=''),
        sa.Column('category', sa.String(100), nullable=False, server_default='spaces'),
        sa.Column('sort_order', sa.Integer(), nullable=False, server_default='0'),
        sa.Column('is_visible', sa.Boolean(), nullable=False, server_default='true'),
        sa.Column('is_published', sa.Boolean(), nullable=False, server_default='true'),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )
    op.create_index('ix_gallery_items_category', 'gallery_items', ['category'], unique=False)

    # 2. Fee Funding Items table
    op.create_table(
        'fee_funding_items',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('subtitle', sa.String(255), nullable=False, server_default=''),
        sa.Column('description', sa.Text(), nullable=False, server_default=''),
        sa.Column('item_type', sa.String(50), nullable=False, server_default='funding'),
        sa.Column('badge_text', sa.String(100), nullable=False, server_default=''),
        sa.Column('icon_name', sa.String(50), nullable=False, server_default='Sparkles'),
        sa.Column('pricing_details', sa.String(255), nullable=False, server_default=''),
        sa.Column('cta_label', sa.String(100), nullable=False, server_default=''),
        sa.Column('cta_url', sa.String(500), nullable=False, server_default=''),
        sa.Column('features_list', postgresql.JSONB(astext_type=sa.Text()), nullable=False, server_default='[]'),
        sa.Column('sort_order', sa.Integer(), nullable=False, server_default='0'),
        sa.Column('is_visible', sa.Boolean(), nullable=False, server_default='true'),
        sa.Column('is_published', sa.Boolean(), nullable=False, server_default='true'),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False)
    )
    op.create_index('ix_fee_funding_items_type', 'fee_funding_items', ['item_type'], unique=False)

def downgrade() -> None:
    op.drop_table('fee_funding_items')
    op.drop_table('gallery_items')
