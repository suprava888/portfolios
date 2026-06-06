import re

from app.data.custom_qna import CUSTOM_QNA
from app.schemas.chat import ChatSuggestion


def normalize_text(value: str) -> str:
    normalized = re.sub(r"[^a-z0-9\s]", " ", value.lower())
    return re.sub(r"\s+", " ", normalized).strip()


def get_suggestions() -> list[ChatSuggestion]:
    """Return the first 5 QnA items as suggested questions."""
    return [
        ChatSuggestion(id=item["id"], question=item["question"], answer=item["answer"])
        for item in CUSTOM_QNA[:5]
    ]


def find_custom_answer(message: str) -> ChatSuggestion | None:
    """Try to find a direct custom answer by matching id, question, or aliases."""
    normalized_message = normalize_text(message)

    for item in CUSTOM_QNA:
        candidates = [item["id"], item["question"], *item.get("aliases", [])]
        normalized_candidates = {normalize_text(c) for c in candidates}
        if normalized_message in normalized_candidates:
            return ChatSuggestion(
                id=item["id"],
                question=item["question"],
                answer=item["answer"],
            )

    return None
