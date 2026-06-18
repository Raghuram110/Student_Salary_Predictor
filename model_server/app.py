from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

app = Flask(__name__)
CORS(app)

model = pickle.load(
    open("model/model.pkl", "rb")
)

@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    cgpa = float(data["cgpa"])
    iq = float(data["iq"])
    experience = float(data["experience"])

    prediction = model.predict(
        [[cgpa, iq, experience]]
    )[0]

    return jsonify({
        "salary": round(prediction, 2)
    })

if __name__ == "__main__":
    app.run(port=5000, debug=True)