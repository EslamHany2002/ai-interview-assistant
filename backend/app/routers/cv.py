from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.auth_service import get_current_user
from app.services.cv_service import extract_text_from_pdf, analyze_cv, generate_cv_questions
from app.services.question_engine import create_session
from app.models.user import User
from app.models.session import InterviewSession, Question

router = APIRouter()

@router.post("/upload")
async def upload_cv(
    file: UploadFile = File(...),
    job_title: str = "Software Engineer",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="PDF files only")

    file_bytes = await file.read()
    cv_text = extract_text_from_pdf(file_bytes)

    if not cv_text:
        raise HTTPException(status_code=400, detail="Could not extract text from PDF")

    # تحليل الـ CV
    cv_analysis = analyze_cv(cv_text)

    # توليد أسئلة مخصصة من الـ CV
    questions_text = generate_cv_questions(cv_text, job_title)

    # إنشاء session جديدة
    session = InterviewSession(
        user_id=current_user.id,
        job_title=job_title,
        experience=f"{cv_analysis.get('experience_years', '?')} years",
        status="in_progress"
    )
    db.add(session)
    db.flush()

    for q_text in questions_text:
        db.add(Question(session_id=session.id, text=q_text))

    db.commit()
    db.refresh(session)

    return {
        "session_id": str(session.id),
        "cv_analysis": cv_analysis,
        "message": "CV analyzed successfully"
    }