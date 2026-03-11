from flask import Flask, request, jsonify
from datetime import datetime

app = Flask(__name__)


def is_anomalous(metric: dict):
    """
    Simple rule-based anomaly detection.
    This can be extended to use statistical models or ML.
    """
    cpu = metric.get("cpu_usage", 0)
    mem = metric.get("memory_usage", 0)
    err = metric.get("error_rate", 0)

    reasons = []

    if cpu > 80:
        reasons.append("CPU spike detected (> 80%)")
    if mem > 85:
        reasons.append("Memory spike detected (> 85%)")
    if err > 0.05:
        reasons.append("Error rate spike detected (> 5%)")

    anomaly = len(reasons) > 0
    reason = "; ".join(reasons) if reasons else "normal"
    return anomaly, reason


@app.route("/analyze", methods=["POST"])
def analyze():
    payload = request.get_json(force=True) or {}
    service = payload.get("service", "unknown-service")

    anomaly, reason = is_anomalous(payload)

    return jsonify(
        {
            "service": service,
            "anomaly": anomaly,
            "reason": reason,
            "evaluated_at": datetime.utcnow().isoformat() + "Z",
        }
    )


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200


if __name__ == "__main__":
    # Default port 5001, can be overridden via environment if needed
    app.run(host="0.0.0.0", port=5001)

