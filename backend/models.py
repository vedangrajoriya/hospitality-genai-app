from pydantic import BaseModel
from typing import Optional

class GenerateRequest(BaseModel):
    prompt: str

class GenerateResponse(BaseModel):
    description: str
    image_url: Optional[str] = None
    error: Optional[str] = None
