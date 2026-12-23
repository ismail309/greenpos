from datetime import datetime
from uuid import UUID, uuid4

from sqlalchemy import (
    BigInteger,
    ForeignKey,
    Identity,
    Integer,
    String,
    CHAR,
    TIMESTAMP,
    JSON,
    text,
)
from sqlalchemy.dialects.postgresql import UUID as PG_UUID, JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class Platform(Base):
    __tablename__ = "platforms"

    platform_id: Mapped[int] = mapped_column(
        BigInteger, Identity(always=True), primary_key=True
    )

    uuid: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True), default=uuid4, unique=True, nullable=False
    )

    code: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)

    name: Mapped[str] = mapped_column(String(255), nullable=False)

    status_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("statuses.status_id"), nullable=False
    )

    region: Mapped[str | None] = mapped_column(String(50), nullable=True)

    primary_domain: Mapped[str | None] = mapped_column(
        String(255), unique=True, nullable=True
    )

    default_currency: Mapped[str] = mapped_column(
        CHAR(3), nullable=False, server_default=text("'PKR'")
    )

    default_timezone: Mapped[str] = mapped_column(
        String(50), nullable=False, server_default=text("'Asia/Karachi'")
    )

    default_locale: Mapped[str] = mapped_column(
        String(10), nullable=False, server_default=text("'en'")
    )

    theme: Mapped[dict] = mapped_column(
        JSONB, nullable=False, server_default=text("'{}'::jsonb")
    )

    settings: Mapped[dict] = mapped_column(
        JSONB, nullable=False, server_default=text("'{}'::jsonb")
    )

    created_at: Mapped[datetime] = mapped_column(
        TIMESTAMP(timezone=True), server_default=text("now()"), nullable=False
    )

    updated_at: Mapped[datetime] = mapped_column(
        TIMESTAMP(timezone=True), server_default=text("now()"), nullable=False
    )

    # Relationships

    status = relationship("Status", back_populates="platforms")

    organizations = relationship("Organization", back_populates="platform")

    users = relationship("User", back_populates="platform")

    persons = relationship("Person", back_populates="platform")
