# backend/main.py
from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
import models, schemas, database

app = FastAPI()
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=database.engine)

# Dependency
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/emotion/", response_model=schemas.EmotionResponse)
def create_emotion(entry: schemas.EmotionCreate, db: Session = Depends(get_db)):
    new_entry = models.EmotionEntry(emotion=entry.emotion)
    db.add(new_entry)
    db.commit()
    db.refresh(new_entry)
    return new_entry


# @app.get("/history/", response_model=list[schemas.EmotionResponse])
# def get_history(db: Session = Depends(get_db)):
#     return db.query(models.EmotionEntry).order_by(models.EmotionEntry.timestamp.desc()).all()

 
@app.get("/history/")
def get_history(db: Session = Depends(get_db)):
    history = db.query(models.EmotionEntry).order_by(models.EmotionEntry.timestamp.desc()).all()
    return history
