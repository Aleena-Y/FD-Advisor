from flask import Flask, jsonify, request
from flask_cors import CORS
from scraper import get_fd_rates
from ai import ask_fd_ai
import logging

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.route("/api/fd-rates", methods=["GET"])
def fd_rates():
    """Fetch current FD rates from all banks"""
    try:
        rates = get_fd_rates()
        logger.info(f"Fetched {len(rates)} banks")
        return jsonify(rates)
    except Exception as e:
        logger.error(f"Error fetching rates: {e}")
        return jsonify({"error": "Failed to fetch rates"}), 500

@app.route("/api/ask", methods=["POST"])
def ask():
    """Get AI recommendation"""
    try:
        data = request.json
        question = data.get("question", "")
        principal = data.get("principal", 500000)
        tenure = data.get("tenure", 24)
        compounding = data.get("compounding", "quarterly")
        
        if not question:
            return jsonify({"error": "Question required"}), 400
        
        # Get current rates
        fd_data = get_fd_rates()
        
        # Get AI response
        reply = ask_fd_ai(question, fd_data, principal, tenure, compounding)
        
        return jsonify({"reply": reply})
    except Exception as e:
        logger.error(f"Error in ask endpoint: {e}")
        return jsonify({"error": str(e)}), 500

@app.route("/api/health", methods=["GET"])
def health():
    """Health check endpoint"""
    return jsonify({"status": "ok"})

if __name__ == "__main__":
    app.run(debug=True, port=5000)
