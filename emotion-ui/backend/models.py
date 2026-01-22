# backend/models.py
from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from database import Base

class EmotionEntry(Base):
    __tablename__ = "emotions"

    id = Column(Integer, primary_key=True, index=True)
    emotion = Column(String, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
