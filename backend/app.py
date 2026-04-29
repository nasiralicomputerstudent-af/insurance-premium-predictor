from fastapi import FastAPI
from fastapi.responses import JSONResponse

from model.predict import predict_output, MODEL_VERSION, model
from schema.user_input import UserInput
from schema.prediction_response import PredictionResponse

app = FastAPI()

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# human readable
@app.get('/')
def home():
    return {'message': "Insurance Premium prediction api"}
# machine readable 
@app.get('/health')
def health_check():
    return{
        'status': 'OK',
        'version': MODEL_VERSION,
        'model_loaded': model is not None
    }

@app.post('/predict', response_model=PredictionResponse)

def predict_premium(data : UserInput):
     
     user_input = {
        'bmi': data.bmi,
        'age_group': data.age_group,
        'lifestyle_risk': data.lifestyle_risk,
        'city_tier': data.city_tier,
        'income_lpa': data.income_lpa,
        'occupation': data.occupation
     }

     try:
           prediction = predict_output(user_input)
           return JSONResponse(status_code=200, content={'Response':prediction})
     
     except Exception as e:      
           return JSONResponse(status_code=500, content={'message': str(e)})