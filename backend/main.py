"""FastAPI server exposing the existing EduBridge conversational RAG pipeline."""

from __future__ import annotations

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from backend.rag_service import (
    ask_albert,
    clear_session_history,
    get_rag_chain,
    get_status,
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(_: FastAPI):
    """Initialize the existing RAG chain once when the server starts."""
    try:
        get_rag_chain()
        status = get_status()
        logger.info(
            "Albert RAG service ready: collection='%s', vectors=%d",
            status["collection_name"],
            status["vector_count"],
        )
    except Exception:
        logger.exception("Failed to initialize Albert RAG service during startup")
    yield


app = FastAPI(
    title="EduBridge AI – Albert Chatbot API",
    description="API wrapper around the existing LangChain + ChromaDB conversational RAG pipeline.",
    version="1.0.0",
    lifespan=lifespan,
)

# Allow local Vite dev servers to call the FastAPI backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_origin_regex=r"^http://(localhost|127\.0\.0\.1):\d+$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000)
    session_id: str = Field(..., min_length=1, max_length=128)


class ChatResponse(BaseModel):
    answer: str


class ResetSessionRequest(BaseModel):
    session_id: str = Field(..., min_length=1, max_length=128)


@app.get("/api/health")
def health_check() -> dict:
    """Return service health and ChromaDB connection details."""
    return {"status": "ok", **get_status()}


@app.post("/api/chat", response_model=ChatResponse)
def chat(request: ChatRequest) -> ChatResponse:
    """Send a user message through the existing conversational RAG chain."""
    message = request.message.strip()
    session_id = request.session_id.strip()

    if not message:
        raise HTTPException(status_code=400, detail="Message cannot be empty.")
    if not session_id:
        raise HTTPException(status_code=400, detail="Session ID cannot be empty.")

    try:
        answer = ask_albert(message=message, session_id=session_id)
        return ChatResponse(answer=answer)
    except RuntimeError as exc:
        logger.error("RAG service configuration error: %s", exc)
        raise HTTPException(
            status_code=503,
            detail="Albert is temporarily unavailable due to a backend configuration issue.",
        ) from exc
    except Exception as exc:
        logger.exception("Error while generating response for session '%s'", session_id)
        raise HTTPException(
            status_code=500,
            detail="Sorry, I ran into an error while processing your question. Please try again.",
        ) from exc


@app.post("/api/chat/reset")
def reset_chat(request: ResetSessionRequest) -> dict:
    """Clear stored conversation history for a session ID."""
    session_id = request.session_id.strip()
    if not session_id:
        raise HTTPException(status_code=400, detail="Session ID cannot be empty.")
    cleared = clear_session_history(session_id)
    return {"status": "ok", "cleared": cleared}
