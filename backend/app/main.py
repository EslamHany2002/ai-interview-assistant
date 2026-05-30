from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

# 1. استورد Base و engine من الداتا بيز
from app.database import Base, engine

# 2. استورد الموديلز عشان الـ Base يعرفها (حتى لو مش مستخدمها مباشرة)
from app.models import user, session as session_model
from app.routers import interview, auth, cv



# تحميل متغيرات البيئة
load_dotenv()

app = FastAPI(title="AI Interview Assistant", version="1.0.0")

# 3. إنشاء الجداول
# الخطوة دي لازم تكون بعد استيراد الموديلز
Base.metadata.create_all(bind=engine)

# إعدادات الـ CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

# تسجيل الـ Routers
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(interview.router, prefix="/api/interview", tags=["Interview"])
app.include_router(cv.router, prefix="/api/cv", tags=["CV"])


@app.get("/")
def root():
    return {"status": "running", "message": "Backend is structured and live!"}

@app.get("/check-key")
def check_key():
    return {"openai_key_set": bool(os.getenv("OPENAI_API_KEY"))}