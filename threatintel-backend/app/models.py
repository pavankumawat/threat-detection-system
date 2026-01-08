from pydantic import BaseModel
from typing import List
from datetime import datetime

class IOC(BaseModel):
    indicator: str
    type: str
    source: str
    tags: List[str] = []
    confidence: int = 50
    created_at: datetime
