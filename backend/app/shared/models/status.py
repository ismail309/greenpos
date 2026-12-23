from typing import TYPE_CHECKING
from sqlalchemy import VARCHAR, String, CHAR, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base

if TYPE_CHECKING:
    from app.features.identity.models.user import User


class Status(Base):

    __tablename__ = "statuses"

    status_id: Mapped[int] = mapped_column(
        primary_key=True, autoincrement=True, index=True
    )

    type: Mapped[str] = mapped_column(String(50), nullable=False)

    code: Mapped[str] = mapped_column(VARCHAR(50), nullable=False)

    name: Mapped[str] = mapped_column(String(50), nullable=False)

    description: Mapped[str | None] = mapped_column(String(255), nullable=True)

    # Relationships
    platforms = relationship("Platform", back_populates="status")

    users = relationship("User", back_populates="status")

    organizations = relationship("Organization", back_populates="status")

    branches = relationship("Branch", back_populates="status")

    designations = relationship("Designation", back_populates="status")

    __table_args__ = (UniqueConstraint("type", "code"),)
