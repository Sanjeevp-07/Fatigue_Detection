"""
Mental Fog Detection — Flask Backend (Keras/TensorFlow LSTM)
=============================================================
Model input shape: (None, 167, 3)  — 167 timesteps × 3 EEG channels
Endpoints: POST /analyze  →  accepts form data with patient info + CSV file
           POST /predict  →  { "input": [[167 rows] × 3 cols] }
           GET  /health   →  server + model status
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
import os
import logging
from io import StringIO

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


def process_csv_file(file):
    """Process uploaded CSV file and extract EEG data."""
    try:
        # Try multiple encodings
        encodings = ['utf-8', 'latin-1', 'iso-8859-1', 'cp1252', 'utf-16']
        content = None
        
        for encoding in encodings:
            try:
                file.seek(0)  # Reset file pointer
                content = file.read().decode(encoding)
                log.info(f"Successfully decoded CSV with {encoding} encoding")
                break
            except (UnicodeDecodeError, AttributeError):
                continue
        
        if content is None:
            raise ValueError("Could not decode CSV file. Please save it as UTF-8 encoding.")
        
        # Read CSV
        df = pd.read_csv(StringIO(content))
        
        log.info(f"CSV shape: {df.shape}")
        
        # Expected: 167 rows × 3 columns (or 501 values flattened)
        if df.shape[1] >= N_CHANNELS:
            # Take first 3 columns if more exist
            eeg_data = df.iloc[:TIMESTEPS, :N_CHANNELS].values
        else:
            raise ValueError(f"CSV must have at least {N_CHANNELS} columns, got {df.shape[1]}")
        
        # Validate shape
        if eeg_data.shape[0] < TIMESTEPS:
            raise ValueError(f"CSV must have at least {TIMESTEPS} rows, got {eeg_data.shape[0]}")
        
        return eeg_data[:TIMESTEPS, :N_CHANNELS]
    except ValueError as e:
        raise e
    except Exception as e:
        raise ValueError(f"Failed to process CSV: {str(e)}")


def demo_predict(arr):
    energy = float(np.mean(np.abs(arr)))
    fatigued   = energy < 30.0
    confidence = min(0.95, 0.5 + abs(energy - 30.0) / 60.0)
    return {
        "prediction": int(fatigued),
        "label":      "Fatigued" if fatigued else "Alert",
        "confidence": round(confidence * 100, 2),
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


@app.route("/analyze", methods=["POST"])
def analyze():
    """
    New endpoint for form data submission with patient info + CSV file
    Expects: name, age, gender, notes (optional), file (CSV)
    Returns: fatigue (bool), confidence (%), message
    """
    try:
        # Extract form data
        name = request.form.get('name', '')
        age = request.form.get('age', '')
        gender = request.form.get('gender', '')
        notes = request.form.get('notes', '')
        
        # Validate required fields
        if not name or not age or not gender:
            return jsonify({"error": "Missing required fields: name, age, or gender"}), 400
        
        # Get uploaded file
        if 'file' not in request.files:
            return jsonify({"error": "No file uploaded"}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({"error": "No file selected"}), 400
        
        if not file.filename.endswith('.csv'):
            return jsonify({"error": "File must be a CSV"}), 400
        
        # Process CSV and extract EEG data
        try:
            eeg_data = process_csv_file(file)
        except ValueError as e:
            return jsonify({"error": str(e)}), 422
        
        # Validate and reshape data
        arr = validate_input(eeg_data)
        
        # Run prediction
        if model is None:
            result = demo_predict(arr)
            log.info("DEMO ANALYZE → Patient: %s, Age: %s, Result: %s", name, age, result["label"])
        else:
            try:
                prob = float(model.predict(arr, verbose=0)[0][0])
                pred = 1 if prob >= 0.5 else 0
                confidence = prob if pred == 1 else 1 - prob
                result = {
                    "prediction": pred,
                    "label": "Fatigued" if pred == 1 else "Alert",
                    "confidence": round(confidence * 100, 2),
                    "raw_prob": round(prob, 4),
                    "demo_mode": False,
                }
                log.info("ANALYZE → Patient: %s, Age: %s, Result: %s (prob=%.3f)", 
                        name, age, result["label"], prob)
            except Exception as e:
                log.exception("Inference error")
                return jsonify({"error": f"Prediction failed: {str(e)}"}), 500
        
        # Format response for frontend
        response = {
            "fatigue": result["prediction"] == 1,
            "confidence": result["confidence"],
            "message": generate_message(result, name, age, gender, notes)
        }
        
        return jsonify(response)
        
    except Exception as e:
        log.exception("Analysis error")
        return jsonify({"error": str(e)}), 500


def generate_message(result, name, age, gender, notes):
    """Generate a helpful message based on the analysis result."""
    if result["prediction"] == 1:
        return (f"Analysis indicates cognitive fatigue for {name}. "
                f"Confidence level: {result['confidence']}%. "
                f"Recommend rest period and reassessment. "
                f"{'Note: ' + notes if notes else ''}")
    else:
        return (f"Neural activity patterns for {name} show normal alertness. "
                f"Confidence level: {result['confidence']}%. "
                f"No immediate fatigue indicators detected.")


@app.route("/predict", methods=["POST"])
def predict():
    """
    Original endpoint for raw EEG data prediction
    Expects: { "input": [[167 rows] × 3 cols] }
    """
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
            "confidence": round(confidence * 100, 2),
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