
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return "Flask Backend is Running!"

@app.route("/submit", methods=["POST"])
def submit():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    if not name or not email or not message:
        return jsonify({
            "error": "All fields are required"
        }), 400

    print("Received Form Data:")
    print("Name:", name)
    print("Email:", email)
    print("Message:", message)

    return jsonify({
        "success": True,
        "message": "Form submitted successfully!",
        "data": data
    }), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
