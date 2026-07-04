import os

BASE_DIR = os.path.abspath(os.path.dirname(__file__))

MODEL_PATH = os.path.join(
    BASE_DIR,
    "models",
    "best_xgb_model.joblib"
)
FEATURES_PATH = os.path.join(
    BASE_DIR,
    "models",
    "feature_names.joblib"
)
SCALER_PATH = os.path.join(
    BASE_DIR,
    "models",
    "scaler.joblib"
)