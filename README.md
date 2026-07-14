# Credit Scoring System

An AI-powered credit scoring and loan approval web application built with Flask and machine learning. The app collects customer, financial, credit, and loan details, then returns a loan decision with approval probability, risk category, and recommendation reasons.

## Overview

This project uses a trained XGBoost classification model to estimate whether a loan application should be approved or rejected. The Flask frontend provides a multi-step application form, while the backend handles preprocessing, feature scaling, model inference, and JSON prediction responses.

Key outputs include:

- Loan approval or rejection status
- Approval probability
- Low, medium, or high risk classification
- AI-generated recommendation reasons based on applicant profile
- Responsive banking-style dashboard interface

## Features

- Flask web application with a clean customer application flow
- XGBoost-based credit approval prediction
- Serialized model, scaler, and feature list loaded with Joblib
- Structured preprocessing for numerical and categorical inputs
- Real-time `/predict` endpoint for form submissions
- Dynamic recommendation reasons for credit score, income, debt, savings, history, defaults, and payment behavior
- Responsive HTML, CSS, and JavaScript frontend

## Technology Stack

| Area | Tools |
| --- | --- |
| Backend | Python, Flask |
| Machine Learning | XGBoost, Scikit-learn, Pandas, NumPy |
| Model Serialization | Joblib |
| Frontend | HTML5, CSS3, JavaScript |
| Deployment Support | Gunicorn |

## Project Structure

```text
Credit_Scoring_System/
|-- app.py
|-- config.py
|-- requirements.txt
|-- README.md
|-- models/
|   |-- best_xgb_model.joblib
|   |-- feature_names.joblib
|   `-- scaler.joblib
|-- utils/
|   |-- predictor.py
|   `-- preprocess.py
|-- templates/
|   `-- index.html
`-- statics/
    |-- css/
    |   `-- style.css
    `-- js/
        `-- script.js
```

## How It Works

```text
User submits loan application
        |
Flask receives form data
        |
DataPreprocessor builds the model feature frame
        |
Scaler transforms numeric columns
        |
XGBoost model predicts approval result
        |
Application returns status, probability, risk, and reasons
```

## Input Features

### Numerical Features

- Age
- Years employed
- Annual income
- Credit score
- Credit history years
- Savings assets
- Current debt
- Defaults on file
- Delinquencies in the last 2 years
- Derogatory marks
- Loan amount
- Interest rate
- Debt-to-income ratio
- Loan-to-income ratio
- Payment-to-income ratio

### Categorical Features

- Occupation status
- Product type
- Loan intent

## Prediction Logic

The model returns a class prediction and probability score. The application converts the approval probability into a risk label:

| Approval Probability | Risk Level |
| --- | --- |
| 80% and above | Low Risk |
| 50% to 79.99% | Medium Risk |
| Below 50% | High Risk |

The app also generates recommendation reasons from the submitted financial profile, such as strong income, healthy savings, excellent payment history, high existing debt, or previous loan defaults.

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/kalavanthulasekhar/Credit_Scoring_System.git
cd Credit_Scoring_System
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

### 3. Activate the virtual environment

Windows:

```bash
.venv\Scripts\activate
```

Linux or macOS:

```bash
source .venv/bin/activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the application

```bash
python app.py
```

Open the app in your browser:

```text
http://127.0.0.1:5000
```

## Usage

1. Open the application in a browser.
2. Fill in the customer, financial, credit, and loan details.
3. Submit the application form.
4. Review the prediction result, approval probability, risk category, and recommendation reasons.

## API Endpoint

### `POST /predict`

Accepts form data from the loan application page and returns a JSON response.

Example success response:

```json
{
  "success": true,
  "prediction": "Loan Approved",
  "probability": 86.42,
  "risk": "Low Risk",
  "reasons": [
    "Excellent Credit Score",
    "Strong Annual Income",
    "Low Existing Debt"
  ]
}
```

Example error response:

```json
{
  "success": false,
  "error": "Missing required form field"
}
```

## Model Files

The application expects these files inside the `models/` directory:

- `best_xgb_model.joblib`: trained XGBoost classification model
- `scaler.joblib`: fitted scaler for numeric columns
- `feature_names.joblib`: ordered feature list used during preprocessing

Keep these files in sync. If the model is retrained with different features, regenerate the scaler and feature list as well.

## Future Enhancements

- User authentication
- Admin dashboard
- Prediction history
- Database integration
- PDF report generation
- Explainable AI with SHAP
- Docker deployment
- Cloud deployment

## Author

**Kalavanthula Sekhar**

AI and Machine Learning Engineer  
Python Developer | Flask Developer | Machine Learning Enthusiast

GitHub: <https://github.com/kalavanthulasekhar>
deploy link:-https://credit-risk-prediction-t64a.onrender.com

## License

This project is intended for educational and portfolio use. Add a `LICENSE` file before publishing with a formal open-source license.
