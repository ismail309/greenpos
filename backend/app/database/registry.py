"""
Database model registry.

All SQLAlchemy models must be imported here
so Alembic can discover them.
"""

from app.shared.models.status import Status
from app.features.identity.models.person import Person
from app.features.identity.models.user import User
from app.features.organizations.models.branch import Branch
from app.features.organizations.models.organization import Organization
from app.features.organizations.models.platform import Platform
from app.features.organizations.models.designation import Designation
