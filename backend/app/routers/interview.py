from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.interview import SessionCreate, AnswerSubmit, SessionResponse
from app.services.question_engine import create_session, evaluate_answer
from app.services.auth_service import get_current_user
from app.models.session import InterviewSession, Question
from app.models.user import User
from fastapi.responses import StreamingResponse
from app.services.pdf_service import generate_interview_report
import io

router = APIRouter()

@router.post("/start", response_model=SessionResponse)
def start_interview(
    data: SessionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    try:
        session = create_session(
            db=db,
            user_id=str(current_user.id),
            job_title=data.job_title,
            experience=data.experience
        )
        return session
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/answer")
def submit_answer(
    data: AnswerSubmit,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    question = db.query(Question).filter(Question.id == data.question_id).first()
    if not question:
        raise HTTPException(status_code=404, detail="Question not found")

    session = db.query(InterviewSession).filter(
        InterviewSession.id == question.session_id,
        InterviewSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(status_code=403, detail="Not your session")

    result = evaluate_answer(
        question=question.text,
        answer=data.answer,
        job_title=session.job_title
    )

    question.answer = data.answer
    question.score = result["score"]
    question.feedback = result["feedback"]
    db.commit()

    return {
        "score": result["score"],
        "feedback": result["feedback"],
        "strengths": result["strengths"],
        "improvement": result["improvement"]
    }


@router.get("/session/{session_id}", response_model=SessionResponse)
def get_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    session = db.query(InterviewSession).filter(
        InterviewSession.id == session_id,
        InterviewSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    return session


@router.get("/session/{session_id}/report")
def download_report(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    session = db.query(InterviewSession).filter(
        InterviewSession.id == session_id,
        InterviewSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    session_data = {
        "job_title": session.job_title,
        "experience": session.experience,
        "questions": [
            {
                "text": q.text,
                "answer": q.answer,
                "score": q.score,
                "feedback": q.feedback,
            }
            for q in session.questions
        ]
    }

    pdf_bytes = generate_interview_report(session_data)

    return StreamingResponse(
        io.BytesIO(pdf_bytes),
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename=interview_report_{session_id[:8]}.pdf"}
    )
