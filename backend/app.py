"""
Mental Fog Detection — Flask Backend (Keras/TensorFlow LSTM)
=============================================================
Model input shape: (None, 167, 3)  — 167 timesteps × 3 EEG channels
Endpoint: POST /predict  →  { "input": [[167 rows] × 3 cols] }
          GET  /health   →  server + model status
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import os
import logging

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
log = logging.getLogger(__name__)

# ── Model loading ──────────────────────────────────────────────────────────────
MODEL_PATH = os.path.join(os.path.dirname(__file__), "model", "fatigue_model.h5")
model = None

def load_model():
    global model
    if not os.path.exists(MODEL_PATH):
        log.warning("⚠  Model not found at %s — running in DEMO mode.", MODEL_PATH)
        return
    try:
        from tensorflow.keras.models import load_model as keras_load
        model = keras_load(MODEL_PATH)
        log.info("✅ Keras model loaded. Input shape: %s", model.input_shape)
    except Exception as e:
        log.error("❌ Failed to load model: %s", e)

load_model()

# ── Constants matching the model ───────────────────────────────────────────────
TIMESTEPS  = 167
N_CHANNELS = 3

# ── Helpers ────────────────────────────────────────────────────────────────────
def validate_input(data):
    arr = np.array(data, dtype=np.float32)
    if arr.shape == (TIMESTEPS * N_CHANNELS,):
        arr = arr.reshape(1, TIMESTEPS, N_CHANNELS)
    elif arr.shape == (TIMESTEPS, N_CHANNELS):
        arr = arr.reshape(1, TIMESTEPS, N_CHANNELS)
    elif arr.shape == (1, TIMESTEPS, N_CHANNELS):
        pass
    else:
        raise ValueError(
            f"Expected shape ({TIMESTEPS},{N_CHANNELS}) or flat {TIMESTEPS*N_CHANNELS} values, "
            f"got shape {arr.shape}."
        )
    if not np.isfinite(arr).all():
        raise ValueError("Input contains NaN or Inf values.")
    return arr


def demo_predict(arr):
    energy = float(np.mean(np.abs(arr)))
    fatigued   = energy < 30.0
    confidence = min(0.95, 0.5 + abs(energy - 30.0) / 60.0)
    return {
        "prediction": int(fatigued),
        "label":      "Fatigued" if fatigued else "Alert",
        "confidence": round(confidence, 4),
        "demo_mode":  True,
    }

# ── Routes ─────────────────────────────────────────────────────────────────────
@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status":      "ok",
        "model_ready": model is not None,
        "demo_mode":   model is None,
        "model_input": f"(None, {TIMESTEPS}, {N_CHANNELS})",
    })


@app.route("/predict", methods=["POST"])
def predict():
    body = request.get_json(silent=True)
    if not body or "input" not in body:
        return jsonify({"error": "Missing 'input' in request body."}), 400

    try:
        arr = validate_input(body["input"])
    except ValueError as e:
        return jsonify({"error": str(e)}), 422

    if model is None:
        result = demo_predict(arr)
        log.info("DEMO → %s", result["label"])
        return jsonify(result)

    try:
        prob       = float(model.predict(arr, verbose=0)[0][0])
        pred       = 1 if prob >= 0.5 else 0
        confidence = prob if pred == 1 else 1 - prob
        result = {
            "prediction": pred,
            "label":      "Fatigued" if pred == 1 else "Alert",
            "confidence": round(confidence, 4),
            "raw_prob":   round(prob, 4),
            "demo_mode":  False,
        }
        log.info("PREDICT → %s (prob=%.3f)", result["label"], prob)
        return jsonify(result)
    except Exception as e:
        log.exception("Inference error")
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
