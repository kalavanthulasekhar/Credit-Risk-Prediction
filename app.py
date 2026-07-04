import os

from flask import Flask, render_template, request, jsonify

from utils.predictor import CreditPredictor

app = Flask(__name__, static_folder="statics")

predictor = CreditPredictor()


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():

    try:

        form = request.form

        prediction, probability = predictor.predict(form)

        approval_probability = float(probability[1]) * 100

        # -----------------------------
        # Risk Classification
        # -----------------------------
        if approval_probability >= 80:
            risk = "Low Risk"
        elif approval_probability >= 50:
            risk = "Medium Risk"
        else:
            risk = "High Risk"

        # -----------------------------
        # Dynamic AI Recommendations
        # -----------------------------

        reasons = []

        credit_score = float(form["credit_score"])
        annual_income = float(form["annual_income"])
        current_debt = float(form["current_debt"])
        credit_history = float(form["credit_history_years"])
        savings = float(form["savings_assets"])
        defaults = float(form["defaults_on_file"])
        delinquencies = float(form["delinquencies_last_2yrs"])
        dti = float(form["debt_to_income_ratio"])

        # Credit Score
        if credit_score >= 750:
            reasons.append("Excellent Credit Score")
        elif credit_score >= 700:
            reasons.append("Good Credit Score")
        else:
            reasons.append("Credit Score Needs Improvement")

        # Income
        if annual_income >= 80000:
            reasons.append("Strong Annual Income")
        elif annual_income >= 50000:
            reasons.append("Stable Annual Income")
        else:
            reasons.append("Income Could Be Higher")

        # Debt
        if current_debt <= 10000:
            reasons.append("Low Existing Debt")
        else:
            reasons.append("High Existing Debt")

        # Savings
        if savings >= 20000:
            reasons.append("Healthy Savings Balance")

        # Credit History
        if credit_history >= 5:
            reasons.append("Long Credit History")

        # Defaults
        if defaults == 0:
            reasons.append("No Previous Defaults")
        else:
            reasons.append("Previous Loan Defaults Found")

        # Delinquencies
        if delinquencies == 0:
            reasons.append("Excellent Payment History")

        # Debt Ratio
        if dti < 0.35:
            reasons.append("Healthy Debt-to-Income Ratio")

        # -----------------------------
        # Return JSON
        # -----------------------------

        return jsonify({

            "success": True,

            "prediction":
                "Loan Approved" if prediction == 1
                else "Loan Rejected",

            "probability":
                round(approval_probability, 2),

            "risk":
                risk,

            "reasons":
                reasons

        })

    except Exception as e:

        return jsonify({

            "success": False,

            "error": str(e)

        }), 500




if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))

    app.run(
        host="0.0.0.0",
        port=port,
        debug=False
    )
