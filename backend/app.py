from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return jsonify({
        "message": "Hybrid Cloud Backend is running"
    })


@app.route("/status")
def status():
    return jsonify({
        "private_cloud": "VirtualBox VM",
        "public_cloud": "AWS EC2",
        "ci_cd": "Jenkins",
        "container": "Docker"
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)