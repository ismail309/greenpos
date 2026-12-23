from datetime import datetime
from uuid import UUID, uuid4

from sqlalchemy import (
    BigInteger,
    CheckConstraint,
    ForeignKey,
    Identity,
    Integer,
    String,
    CHAR,
    TIMESTAMP,
    UniqueConstraint,
    Index,
    text,
)
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class Organization(Base):
    __tablename__ = "organizations"

    organization_id: Mapped[int] = mapped_column(
        BigInteger, Identity(always=True), primary_key=True
    )

    uuid: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True), default=uuid4, unique=True, nullable=False
    )

    platform_id: Mapped[int] = mapped_column(
        BigInteger, ForeignKey("platforms.platform_id"), nullable=False, index=True
    )

    parent_organization_id: Mapped[int | None] = mapped_column(
        BigInteger, ForeignKey("organizations.organization_id"), nullable=True
    )

    name: Mapped[str] = mapped_column(String(255), nullable=False)

    slug: Mapped[str] = mapped_column(String(100), nullable=False)

    legal_name: Mapped[str | None] = mapped_column(String(255), nullable=True)

    tax_number: Mapped[str | None] = mapped_column(String(50), nullable=True)

    currency: Mapped[str | None] = mapped_column(CHAR(3), nullable=True)

    timezone: Mapped[str | None] = mapped_column(String(50), nullable=True)

    country_code: Mapped[str | None] = mapped_column(CHAR(2), nullable=True)

    language: Mapped[str | None] = mapped_column(String(10), nullable=True)

    status_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("statuses.status_id"), nullable=False
    )

    created_at: Mapped[datetime] = mapped_column(
        TIMESTAMP(timezone=True), server_default=text("now()"), nullable=False
    )

    updated_at: Mapped[datetime] = mapped_column(
        TIMESTAMP(timezone=True), server_default=text("now()"), nullable=False
    )

    deleted_at: Mapped[datetime | None] = mapped_column(
        TIMESTAMP(timezone=True), nullable=True
    )

    # Relationships

    platform = relationship("Platform", back_populates="organizations")

    branches = relationship("Branch", back_populates="organization")

    parent_organization = relationship(
        "Organization",
        remote_side=[organization_id],
        back_populates="child_organizations",
    )

    child_organizations = relationship(
        "Organization", back_populates="parent_organization"
    )

    designations = relationship("Designation", back_populates="organization")

    status = relationship("Status", back_populates="organizations")

    __table_args__ = (
        UniqueConstraint("platform_id", "slug", name="uq_organizations_platform_slug"),
        UniqueConstraint(
            "organization_id", "platform_id", name="uq_organizations_id_platform"
        ),
        CheckConstraint("slug = lower(slug)", name="organizations_slug_lowercase"),
        Index("ix_organizations_parent_organization_id", "parent_organization_id"),
    )
