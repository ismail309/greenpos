"""add statuses seed data

Revision ID: 33013a49ff58
Revises: 95e46870ed12
Create Date: 2026-12-02 22:54:06.099284

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = "33013a49ff58"
down_revision: Union[str, Sequence[str], None] = "95e46870ed12"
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
