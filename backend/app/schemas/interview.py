from pydantic import BaseModel
from uuid import UUID
from typing import Optional

class SessionCreate(BaseModel):
    job_title: str
    experience: str

class AnswerSubmit(BaseModel):
    question_id: UUID
    answer: str

class QuestionResponse(BaseModel):
    id: UUID
    text: str
    score: Optional[float] = None
    feedback: Optional[str] = None

    class Config:
        from_attributes = True

class SessionResponse(BaseModel):
    id: UUID
    job_title: str
    experience: str
    status: str
    overall_score: Optional[float] = None
    questions: list[QuestionResponse] = []

    class Config:
        from_attributes = True