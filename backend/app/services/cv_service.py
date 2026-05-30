from groq import Groq
from dotenv import load_dotenv
import PyPDF2
import os

load_dotenv()
client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def extract_text_from_pdf(file_bytes: bytes) -> str:
    import io
    reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
    text = ""
    for page in reader.pages:
        text += page.extract_text() or ""
    return text.strip()

def analyze_cv(cv_text: str) -> dict:
    prompt = f"""
    Analyze this CV and extract the following information.
    Return ONLY valid JSON, no extra text.

    CV Content:
    {cv_text[:3000]}

    Return JSON with:
    - name: candidate name
    - current_role: current or most recent job title
    - experience_years: estimated years of experience (number)
    - top_skills: list of top 5 technical skills
    - summary: 2 sentence professional summary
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

def generate_cv_questions(cv_text: str, job_title: str, num_questions: int = 5) -> list[str]:
    prompt = f"""
    You are an expert technical interviewer.
    Generate {num_questions} interview questions based on this candidate's CV for the role of {job_title}.

    CV Content:
    {cv_text[:3000]}

    Rules:
    - Ask about specific experiences mentioned in the CV
    - Mix technical and behavioral questions
    - Make questions specific to their background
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