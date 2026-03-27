from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from models import GenerateRequest, GenerateResponse
from ai_services import generate_text_groq, generate_image_concept
import asyncio

limiter = Limiter(key_func=get_remote_address)
app = FastAPI(title="Hospitality Concept Generator API")
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# Configure CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins, adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Hospitality Concept Generator API is running"}

@app.post("/api/generate", response_model=GenerateResponse)
@limiter.limit("5/minute")
async def generate_concept(request: Request, payload: GenerateRequest):
    if not payload.prompt:
        raise HTTPException(status_code=400, detail="Prompt is required")
    
    try:
        # We can run these tasks concurrently if they were truly async, but right now they are synchronous
        # To not block the event loop, we can run them in threadpool executors if needed, 
        # or just sequentially for this MVP.
        
        description = generate_text_groq(payload.prompt)
        image_url = generate_image_concept(payload.prompt)
        
        return GenerateResponse(
            description=description,
            image_url=image_url
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
