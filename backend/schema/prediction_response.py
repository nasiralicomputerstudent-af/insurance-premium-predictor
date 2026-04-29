from pydantic import BaseModel, Field
from typing import Dict, Optional

class PredictionResponse(BaseModel):
    predicted_category: str = Field(
        description="Predicted category",
        examples=["High"]
    )
    confidence_score: float = Field(
        description="Most confident score",
        examples=[0.87]
    )
    class_probabilities: Dict[str, float] = Field(
        description="Probabilities for each class",
        examples=[{"high": 0.5, "medium": 0.3, "low": 0.2}]
    )
