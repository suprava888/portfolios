import asyncio
import json
from collections.abc import AsyncIterator
from typing import Any

from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse

from app.schemas.chat import ChatRequest, ChatSuggestion
from app.services.gemini import GeminiChatService
from app.services.qna import find_custom_answer, get_suggestions

router = APIRouter()
chat_service = GeminiChatService()


def sse_event(event: str, data: dict[str, Any]) -> str:
    return f"event: {event}\ndata: {json.dumps(data, ensure_ascii=False)}\n\n"


async def direct_answer_stream(answer: str, qna_id: str) -> AsyncIterator[str]:
    yield sse_event("meta", {"source": "custom_qna", "qna_id": qna_id})
    # Stream word by word for a nice typing effect even on custom answers
    words = answer.split(" ")
    for i, word in enumerate(words):
        chunk = word + (" " if i < len(words) - 1 else "")
        yield sse_event("delta", {"text": chunk})
        await asyncio.sleep(0.03)
    yield sse_event("done", {"source": "custom_qna"})


async def gemini_answer_stream(request: ChatRequest) -> AsyncIterator[str]:
    yield sse_event("meta", {"source": "gemini"})
    try:
        async for text in chat_service.stream_reply(request):
            if text:
                yield sse_event("delta", {"text": text})
                await asyncio.sleep(0)
    except RuntimeError as exc:
        # No API key — fall back to a friendly message
        fallback = (
            "🤖 I'm running in offline mode (no Gemini API key configured). "
            "Try asking: 'Who is Suprava?', 'What are her skills?', 'Show projects', or 'How to contact her?'"
        )
        for word in fallback.split(" "):
            yield sse_event("delta", {"text": word + " "})
            await asyncio.sleep(0.04)
        yield sse_event("done", {"source": "fallback"})
        return
    except Exception:
        yield sse_event("error", {"message": "Unable to stream a response right now."})
        return
    yield sse_event("done", {"source": "gemini"})


@router.get("/suggestions", response_model=list[ChatSuggestion])
async def list_suggestions() -> list[ChatSuggestion]:
    return get_suggestions()


@router.post("/stream")
async def stream_chat(request: ChatRequest) -> StreamingResponse:
    message = request.message.strip()
    if not message:
        raise HTTPException(status_code=400, detail="Message is required.")

    if match := find_custom_answer(message):
        stream = direct_answer_stream(match.answer, match.id)
    else:
        stream = gemini_answer_stream(request)

    return StreamingResponse(
        stream,
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
            "Access-Control-Allow-Origin": "*",
        },
    )
