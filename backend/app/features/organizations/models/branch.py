from datetime import datetime
from uuid import UUID, uuid4

from sqlalchemy import (
    BigInteger,
    Boolean,
    CheckConstraint,
    ForeignKey,
    ForeignKeyConstraint,
    Identity,
    Integer,
    String,
    TIMESTAMP,
    UniqueConstraint,
    Index,
    text,
)
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class Branch(Base):
    __tablename__ = "branches"

    branch_id: Mapped[int] = mapped_column(
        BigInteger, Identity(always=True), primary_key=True
    )

    uuid: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True), default=uuid4, unique=True, nullable=False
    )

    organization_id: Mapped[int] = mapped_column(
        BigInteger,
        ForeignKey("organizations.organization_id"),
        nullable=False,
        index=True,
    )

    parent_branch_id: Mapped[int | None] = mapped_column(BigInteger, nullable=True)

    code: Mapped[str] = mapped_column(String(50), nullable=False)

    name: Mapped[str] = mapped_column(String(255), nullable=False)

    is_head_office: Mapped[bool] = mapped_column(
        Boolean, nullable=False, server_default=text("false")
    )

    phone: Mapped[str | None] = mapped_column(String(30), nullable=True)

    email: Mapped[str | None] = mapped_column(String(255), nullable=True)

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

    organization = relationship("Organization", back_populates="branches")

    parent_branch = relationship(
        "Branch", remote_side=[branch_id], back_populates="child_branches"
    )

    child_branches = relationship("Branch", back_populates="parent_branch")

    status = relationship("Status", back_populates="branches")

    __table_args__ = (
        # Tenant unique branch code
        UniqueConstraint(
            "organization_id", "code", name="uq_branches_organization_code"
        ),
        # Needed for composite FK references
        UniqueConstraint(
            "branch_id", "organization_id", name="uq_branches_id_organization"
        ),
        # Head office cannot have parent branch
        CheckConstraint(
            "NOT is_head_office OR parent_branch_id IS NULL",
            name="ck_branch_head_office_no_parent",
        ),
        # Prevent self reference
        CheckConstraint(
            "parent_branch_id IS DISTINCT FROM branch_id",
            name="ck_branch_no_self_parent",
        ),
        # Parent branch must belong to same organization
        ForeignKeyConstraint(
            ["parent_branch_id", "organization_id"],
            ["branches.branch_id", "branches.organization_id"],
        ),
        # Partial index: head offices
        Index(
            "branches_head_offices",
            "organization_id",
            postgresql_where=text("is_head_office AND deleted_at IS NULL"),
        ),
        # Parent lookup
        Index("branches_by_parent", "parent_branch_id"),
    )
