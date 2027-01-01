"""Reusable RAG service wrapping the existing EduBridge pipeline from RAGBot/bot.ipynb.

Connects to the already-persisted ChromaDB vector store at `RAGBot/chroma_db/`
without re-reading, re-chunking, or re-embedding any PDF documents.
"""

from __future__ import annotations

import logging
import os
import threading
from pathlib import Path
from typing import Any

from dotenv import load_dotenv
from langchain_classic.chains import (
    create_history_aware_retriever,
    create_retrieval_chain,
)
from langchain_classic.chains.combine_documents import create_stuff_documents_chain
from langchain_community.vectorstores import Chroma
from langchain_core.chat_history import InMemoryChatMessageHistory
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.runnables.history import RunnableWithMessageHistory
from langchain_openai import ChatOpenAI, OpenAIEmbeddings

logger = logging.getLogger(__name__)

PROJECT_ROOT = Path(__file__).resolve().parent.parent
ENV_PATH = PROJECT_ROOT / ".env"
CHROMA_DB_DIR = PROJECT_ROOT / "RAGBot" / "chroma_db"
COLLECTION_NAME = "rag_collection"

# Matches RAGBot/bot.ipynb configuration
API_BASE_URL = "https://api.aicredits.in/v1"
EMBEDDING_MODEL = "text-embedding-3-large"
CHAT_MODEL = "openai/gpt-5.4-mini"
RETRIEVER_K = 5

# Session store used by RunnableWithMessageHistory (matches notebook `store`)
store: dict[str, InMemoryChatMessageHistory] = {}
_store_lock = threading.Lock()
_init_lock = threading.Lock()

# Pipeline references (mirrored from RAGBot/bot.ipynb variable names)
embeddings: OpenAIEmbeddings | None = None
vectorstore: Chroma | None = None
retriever: Any = None
llm: ChatOpenAI | None = None
history_aware_retriever: Any = None
question_answer_chain: Any = None
conversational_rag_chain: Any = None
conversational_rag_with_history: RunnableWithMessageHistory | None = None


def get_session_history(session_id: str) -> InMemoryChatMessageHistory:
    """Return or create an in-memory chat history object for a session."""
    with _store_lock:
        if session_id not in store:
            store[session_id] = InMemoryChatMessageHistory()
        return store[session_id]


def clear_session_history(session_id: str) -> bool:
    """Remove a session's stored chat history if present."""
    with _store_lock:
        return store.pop(session_id, None) is not None


def _build_pipeline() -> RunnableWithMessageHistory:
    """Initialize and return the existing conversational RAG chain once."""
    global embeddings, vectorstore, retriever, llm
    global history_aware_retriever, question_answer_chain
    global conversational_rag_chain, conversational_rag_with_history

    load_dotenv(dotenv_path=ENV_PATH, override=False)

    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise RuntimeError(
            "OPENAI_API_KEY is missing. Please check the root .env file."
        )

    if not CHROMA_DB_DIR.exists() or not (CHROMA_DB_DIR / "chroma.sqlite3").exists():
        raise RuntimeError(
            f"Existing ChromaDB database not found at {CHROMA_DB_DIR}. "
            "Refusing to create an empty vector store."
        )

    embeddings = OpenAIEmbeddings(
        model=EMBEDDING_MODEL,
        base_url=API_BASE_URL,
        api_key=api_key,
    )

    vectorstore = Chroma(
        persist_directory=str(CHROMA_DB_DIR),
        embedding_function=embeddings,
        collection_name=COLLECTION_NAME,
    )

    vector_count = vectorstore._collection.count()
    if vector_count == 0:
        raise RuntimeError(
            f"ChromaDB collection '{COLLECTION_NAME}' at {CHROMA_DB_DIR} is empty."
        )

    logger.info(
        "Connected to existing ChromaDB collection '%s' (%d vectors) at %s",
        COLLECTION_NAME,
        vector_count,
        CHROMA_DB_DIR,
    )

    llm = ChatOpenAI(
        model=CHAT_MODEL,
        base_url=API_BASE_URL,
        api_key=api_key,
    )

    # Note: fixes the `search_kwarg` typo from bot.ipynb so k=5 is actually applied
    retriever = vectorstore.as_retriever(search_kwargs={"k": RETRIEVER_K})

    contextualize_q_system_prompt = """Given a chat history and the latest user question \
which might reference context in the chat history, formulate a standalone question \
which can be understood without the chat history. Do NOT answer the question, \
just reformulate it if needed and otherwise return it as is."""

    contextualize_q_prompt = ChatPromptTemplate.from_messages(
        [
            ("system", contextualize_q_system_prompt),
            MessagesPlaceholder("chat_history"),
            ("human", "{input}"),
        ]
    )

    history_aware_retriever = create_history_aware_retriever(
        llm, retriever, contextualize_q_prompt
    )

    qa_system_prompt = """You are Albert, the helpful AI assistant for EduBridge Learning Technologies Pvt. Ltd.
Use only the following pieces of retrieved context to answer the user's question accurately.
Do not invent course availability, fees, discounts, refund exceptions, partnerships, instructor credentials, or placement outcomes.
If the answer is not available in the provided context, politely state that the available EduBridge documents do not specify that information and direct the user to the official contact channels (admissions@edubridge.example, support@edubridge.example, or +91 33 4000 2180).
Keep answers concise, friendly, and clear (around three to five sentences maximum unless listing items like courses or fees).

Context: {context}"""

    qa_prompt = ChatPromptTemplate.from_messages(
        [
            ("system", qa_system_prompt),
            MessagesPlaceholder("chat_history"),
            ("human", "{input}"),
        ]
    )

    question_answer_chain = create_stuff_documents_chain(llm, qa_prompt)

    conversational_rag_chain = create_retrieval_chain(
        history_aware_retriever,
        question_answer_chain,
    )

    conversational_rag_with_history = RunnableWithMessageHistory(
        conversational_rag_chain,
        get_session_history,
        input_messages_key="input",
        history_messages_key="chat_history",
        output_messages_key="answer",
    )

    return conversational_rag_with_history


def get_rag_chain() -> RunnableWithMessageHistory:
    """Thread-safe accessor for the singleton conversational RAG chain."""
    global conversational_rag_with_history
    if conversational_rag_with_history is None:
        with _init_lock:
            if conversational_rag_with_history is None:
                conversational_rag_with_history = _build_pipeline()
    return conversational_rag_with_history


def get_status() -> dict[str, Any]:
    """Return non-sensitive health metadata about the loaded vector store."""
    chain_ready = conversational_rag_with_history is not None
    vector_count = vectorstore._collection.count() if vectorstore is not None else 0
    return {
        "ready": chain_ready,
        "collection_name": COLLECTION_NAME,
        "vector_count": vector_count,
        "chroma_db_exists": (CHROMA_DB_DIR / "chroma.sqlite3").exists(),
        "active_sessions": len(store),
    }


def ask_albert(message: str, session_id: str) -> str:
    """Invoke the existing conversational RAG chain and return Albert's answer."""
    chain = get_rag_chain()
    response = chain.invoke(
        {"input": message},
        config={"configurable": {"session_id": session_id}},
    )
    return response["answer"]
