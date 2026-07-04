import joblib

from config import MODEL_PATH
from config import SCALER_PATH

from utils.preprocess import DataPreprocessor


class CreditPredictor:

    def __init__(self):

        self.model = joblib.load(MODEL_PATH)
        self.scaler = joblib.load(SCALER_PATH)

        self.preprocessor = DataPreprocessor()

    def predict(self, form):

        df = self.preprocessor.transform(form)

        numeric_columns = list(self.scaler.feature_names_in_)
        df[numeric_columns] = self.scaler.transform(df[numeric_columns])

        prediction = self.model.predict(df)[0]

        probability = self.model.predict_proba(df)[0]

        return prediction, probability
