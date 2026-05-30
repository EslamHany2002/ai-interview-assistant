from groq import Groq
from sqlalchemy.orm import Session
from app.models.session import InterviewSession, Question
from dotenv import load_dotenv
import os

load_dotenv()
client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def generate_questions(job_title: str, experience: str, num_questions: int = 5) -> list[str]:
    prompt = f"""
    You are an expert technical interviewer.
    Generate {num_questions} interview questions for:
    - Job Title: {job_title}
    - Experience Level: {experience}

    Rules:
    - Mix technical and behavioral questions
    - Questions should be clear and specific
    - Return ONLY a numbered list, nothing else

    Example format:
    1. Question here
    2. Question here
    """

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7
    )

    raw = response.choices[0].message.content
    lines = [l.strip() for l in raw.strip().split("\n") if l.strip()]
    questions = [l.split(". ", 1)[1] for l in lines if ". " in l]
    return questions


def evaluate_answer(question: str, answer: str, job_title: str) -> dict:
    prompt = f"""
    You are an expert interviewer evaluating a candidate's answer.

    Job Title: {job_title}
    Question: {question}
    Candidate's Answer: {answer}

    Evaluate and return a JSON object with:
    - score: number from 0 to 10
    - feedback: specific constructive feedback (2-3 sentences)
    - strengths: one strength in the answer
    - improvement: one area to improve

    Return ONLY valid JSON, no extra text.
    """

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3
    )

    import json
    raw = response.choices[0].message.content.strip()
    raw = raw.replace("```json", "").replace("```", "").strip()
    return json.loads(raw)


def create_session(db: Session, user_id: str, job_title: str, experience: str) -> InterviewSession:
    questions_text = generate_questions(job_title, experience)

    session = InterviewSession(
        user_id=user_id,
        job_title=job_title,
        experience=experience,
        status="in_progress"
    )
    db.add(session)
    db.flush()

    for q_text in questions_text:
        question = Question(
            session_id=session.id,
            text=q_text
        )
        db.add(question)

    db.commit()
    db.refresh(session)
    return session