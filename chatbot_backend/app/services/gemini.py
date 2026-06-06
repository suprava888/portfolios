import asyncio
from collections.abc import AsyncIterator, Iterator

from google import genai

from app.core.config import cfg
from app.schemas.chat import ChatRequest


class GeminiChatService:
    def __init__(self) -> None:
        self._client: genai.Client | None = None

    @property
    def client(self) -> genai.Client:
        if not cfg.google_api_key:
            raise RuntimeError(
                "GOOGLE_API_KEY is not set. Add it to your .env file to enable AI responses."
            )
        if self._client is None:
            self._client = genai.Client(api_key=cfg.google_api_key)
        return self._client

    async def stream_reply(self, request: ChatRequest) -> AsyncIterator[str]:
        prompt = self._build_prompt(request)
        stream = self.client.models.generate_content_stream(
            model=cfg.gemini_model,
            contents=prompt,
            config={
                "system_instruction": cfg.assistant_system_prompt,
                "temperature": cfg.gemini_temperature,
            },
        )

        sentinel = object()
        while True:
            chunk = await asyncio.to_thread(_next_chunk, stream, sentinel)
            if chunk is sentinel:
                break
            text = getattr(chunk, "text", None)
            if text:
                yield text

    def _build_prompt(self, request: ChatRequest) -> str:
        lines = [
            f"You are answering a visitor on {cfg.portfolio_owner_name}'s portfolio website.",
            "Conversation history:",
        ]
        for msg in request.history[-20:]:
            lines.append(f"{msg.role}: {msg.content}")
        lines.append(f"user: {request.message}")
        return "\n".join(lines)


def _next_chunk(stream: Iterator[object], sentinel: object) -> object:
    return next(stream, sentinel)
