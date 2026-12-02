from typing import TYPE_CHECKING
import uuid as uuid_lib
from datetime import datetime


from sqlalchemy import String, ForeignKey, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base

if TYPE_CHECKING:
    from app.shared.models.status import Status


class User(Base):

    __tablename__ = "users"

    use_id: Mapped[int] = mapped_column(
        primary_key=True, autoincrement=True, index=True
    )

    uuid: Mapped[str] = mapped_column(
        String(36),
        default=lambda: str(uuid_lib.uuid4()),
        unique=True,
        nullable=False,
        index=True,
    )

    email: Mapped[str] = mapped_column(
        String(255), unique=True, nullable=False, index=True
    )

    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)

    first_name: Mapped[str] = mapped_column(String(100), nullable=False)

    last_name: Mapped[str | None] = mapped_column(String(100), nullable=True)

    sta_id: Mapped[int] = mapped_column(ForeignKey("statuses.sta_id"), nullable=False)

    status: Mapped["Status"] = relationship("Status", back_populates="users")

    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )
