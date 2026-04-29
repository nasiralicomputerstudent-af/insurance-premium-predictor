# Insurance Premium Predictor

This project is a full-stack machine learning application that predicts insurance premium categories based on user input. It combines a trained ML model with a FastAPI backend and a React-based frontend to provide real-time predictions.

## Features
- End-to-end integration of machine learning model with web application
- Backend built using FastAPI with proper input validation
- Interactive frontend for user input and result display
- Real-time prediction with confidence scores
- Visual representation of class probabilities

## Model Overview
The model predicts the insurance premium category using both user inputs and derived features. Some important factors include:

- BMI calculated from height and weight
- Age grouped into categories
- Lifestyle risk based on smoking habits and BMI
- City classification into tiers
- Income and occupation

## Tech Stack

### Backend
- FastAPI  
- Scikit-learn
- Numpy 
- pandas
- matplotlib
- Pydantic  

### Frontend
- React.js  
- CSS  

## How to Run

### Backend
cd backend
pip install -r requirements.txt
uvicorn app:app --reload

### Frontend
cd frontend
npm install
npm start

## Future Improvements

- Improve model performance with finetuning and increasing the dataset size
- Deploy the application on cloud platforms
- Add authentication and user history
- Enhance UI with more analytics and insights

## Author

Nasir Ali  
Computer Science Student with focus on Machine Learning and AI