import joblib
import pandas as pd
import numpy as np

from config import FEATURES_PATH


class DataPreprocessor:

    def __init__(self):
        self.feature_names = joblib.load(FEATURES_PATH)

    def transform(self, form):

        # Create dataframe with all features initialized to 0
        df = pd.DataFrame(
            np.zeros((1, len(self.feature_names))),
            columns=self.feature_names
        )

        # ==========================
        # Numerical Features
        # ==========================

        numeric_features = [
            "age",
            "years_employed",
            "annual_income",
            "credit_score",
            "credit_history_years",
            "savings_assets",
            "current_debt",
            "defaults_on_file",
            "delinquencies_last_2yrs",
            "derogatory_marks",
            "loan_amount",
            "interest_rate",
            "debt_to_income_ratio",
            "loan_to_income_ratio",
            "payment_to_income_ratio"
        ]

        for feature in numeric_features:
            df.loc[0, feature] = float(form[feature])

        # ==========================
        # Occupation
        # ==========================

        occupation = form["occupation_status"]

        if occupation != "Salaried":

            col = f"occupation_status_{occupation}"

            if col in df.columns:
                df.loc[0, col] = 1

        # ==========================
        # Product Type
        # ==========================

        product = form["product_type"]

        if product != "Home Loan":

            col = f"product_type_{product}"

            if col in df.columns:
                df.loc[0, col] = 1

        # ==========================
        # Loan Intent
        # ==========================

        intent = form["loan_intent"]

        if intent != "Business":

            col = f"loan_intent_{intent}"

            if col in df.columns:
                df.loc[0, col] = 1

        return df