from datetime import datetime
from uuid import UUID, uuid4

from sqlalchemy import (
    BigInteger,
    ForeignKey,
    Identity,
    Integer,
    String,
    TIMESTAMP,
    UniqueConstraint,
    Index,
    func,
    ForeignKeyConstraint,
    text,
)
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class User(Base):
    __tablename__ = "users"

    user_id: Mapped[int] = mapped_column(
        BigInteger, Identity(always=True), primary_key=True
    )

    uuid: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True), default=uuid4, unique=True, nullable=False
    )

    platform_id: Mapped[int] = mapped_column(
        BigInteger, ForeignKey("platforms.platform_id"), nullable=False, index=True
    )

    person_id: Mapped[int] = mapped_column(BigInteger, nullable=False, unique=True)

    email: Mapped[str] = mapped_column(String(255), nullable=False)

    password_hash: Mapped[str | None] = mapped_column(String(255), nullable=True)

    status_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("statuses.status_id"), nullable=False
    )

    email_verified_at: Mapped[datetime | None] = mapped_column(TIMESTAMP(timezone=True))

    phone_verified_at: Mapped[datetime | None] = mapped_column(TIMESTAMP(timezone=True))

    last_login_at: Mapped[datetime | None] = mapped_column(TIMESTAMP(timezone=True))

    created_at: Mapped[datetime] = mapped_column(
        TIMESTAMP(timezone=True), server_default=text("now()"), nullable=False
    )

    updated_at: Mapped[datetime] = mapped_column(
        TIMESTAMP(timezone=True), server_default=text("now()"), nullable=False
    )

    disabled_at: Mapped[datetime | None] = mapped_column(TIMESTAMP(timezone=True))

    # Relationships

    platform = relationship("Platform", back_populates="users")

    person = relationship("Person", back_populates="user")

    status = relationship("Status", back_populates="users")

    __table_args__ = (
        # Composite tenant-safe FK
        ForeignKeyConstraint(
            ["person_id", "platform_id"], ["persons.person_id", "persons.platform_id"]
        ),
        # Needed for composite FK references
        UniqueConstraint("user_id", "platform_id"),
        # Email unique per platform excluding deleted users
        Index(
            "users_email_per_platform",
            "platform_id",
            func.lower(email),
            unique=True,
        ),
    )
