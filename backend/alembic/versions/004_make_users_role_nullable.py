"""Make users.role column nullable and set default

Revision ID: 004_make_users_role_nullable
Revises: 003_add_gallery_and_fees_funding
Create Date: 2026-08-20 10:40:00.000000

"""
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision = '004_make_users_role_nullable'
down_revision = '003_add_gallery_and_fees_funding'
branch_labels = None
depends_on = None

def upgrade() -> None:
    # Safely alter users.role column in PostgreSQL from old userrole ENUM to VARCHAR(50)
    op.execute("ALTER TABLE users ALTER COLUMN role DROP DEFAULT;")
    op.execute("ALTER TABLE users ALTER COLUMN role TYPE VARCHAR(50) USING role::text;")
    op.execute("ALTER TABLE users ALTER COLUMN role DROP NOT NULL;")
    op.execute("ALTER TABLE users ALTER COLUMN role SET DEFAULT 'guardian';")

def downgrade() -> None:
    op.execute("ALTER TABLE users ALTER COLUMN role TYPE userrole USING role::userrole;")
