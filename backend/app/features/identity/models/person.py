from uuid import UUID, uuid4
from datetime import datetime

from sqlalchemy import (
    BigInteger,
    Date,
    ForeignKey,
    Identity,
    String,
    TIMESTAMP,
    UniqueConstraint,
    text,
)
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class Person(Base):
    __tablename__ = "persons"

    person_id: Mapped[int] = mapped_column(
        BigInteger, Identity(always=True), primary_key=True
    )

    uuid: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True), default=uuid4, unique=True, nullable=False
    )

    platform_id: Mapped[int] = mapped_column(
        BigInteger, ForeignKey("platforms.platform_id"), nullable=False, index=True
    )

    first_name: Mapped[str] = mapped_column(String(100), nullable=False)

    middle_name: Mapped[str | None] = mapped_column(String(100), nullable=True)

    last_name: Mapped[str | None] = mapped_column(String(100), nullable=True)

    display_name: Mapped[str | None] = mapped_column(String(255), nullable=True)

    phone: Mapped[str | None] = mapped_column(String(30), nullable=True)

    alt_phone: Mapped[str | None] = mapped_column(String(30), nullable=True)

    date_of_birth: Mapped[Date | None] = mapped_column(Date, nullable=True)

    gender: Mapped[str | None] = mapped_column(String(20), nullable=True)

    avatar_key: Mapped[str | None] = mapped_column(String(500), nullable=True)

    language: Mapped[str | None] = mapped_column(String(10), nullable=True)

    timezone: Mapped[str | None] = mapped_column(String(50), nullable=True)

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
    platform = relationship("Platform", back_populates="persons")

    user = relationship("User", back_populates="person", uselist=False)

    __table_args__ = (UniqueConstraint("person_id", "platform_id"),)
