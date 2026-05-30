from sqlalchemy import Column, String, DateTime, Float, Text, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from app.database import Base
from datetime import datetime
import uuid

class InterviewSession(Base):
    __tablename__ = "interview_sessions"

    id            = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id       = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    job_title     = Column(String, nullable=False)
    experience    = Column(String, nullable=True)
    status        = Column(String, default="in_progress")  # in_progress / completed
    overall_score = Column(Float, nullable=True)
    created_at    = Column(DateTime, default=datetime.utcnow)

    user      = relationship("User", back_populates="sessions")
    questions = relationship("Question", back_populates="session")


class Question(Base):
    __tablename__ = "questions"

    id          = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    session_id  = Column(UUID(as_uuid=True), ForeignKey("interview_sessions.id"), nullable=False)
    text        = Column(Text, nullable=False)
    answer      = Column(Text, nullable=True)
    score       = Column(Float, nullable=True)
    feedback    = Column(Text, nullable=True)
    created_at  = Column(DateTime, default=datetime.utcnow)

    session = relationship("InterviewSession", back_populates="questions")