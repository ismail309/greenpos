"""add statuses seed data

Revision ID: a569f6d791ca
Revises: 724b357f522e
Create Date: 2026-12-11 15:36:22.472607

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = "a569f6d791ca"
down_revision: Union[str, Sequence[str], None] = "724b357f522e"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:

    op.bulk_insert(
        sa.table(
            "statuses",
            sa.column("code", sa.CHAR(3)),
            sa.column("name", sa.String(50)),
            sa.column("description", sa.String(255)),
        ),
        [
            {
                "code": "act",
                "name": "Active",
                "description": "Record is active",
            },
            {
                "code": "ina",
                "name": "Inactive",
                "description": "Record is inactive",
            },
            {
                "code": "del",
                "name": "Deleted",
                "description": "Record is deleted",
            },
        ],
    )


def downgrade() -> None:

    op.execute("""
        DELETE FROM statuses
        WHERE code IN ('act', 'ina', 'del')
        """)
