# Mental Fog Detection — Backend

## Folder structure

```
backend/
├── app.py
├── requirements.txt
├── model/
│   ├── eeg_model.pkl   ← your trained scikit-learn model (copy here)
│   └── scaler.pkl      ← your StandardScaler (optional, skip if baked into pipeline)
└── README.md
```

---

## Setup (one time)

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
```

---

## Copy your trained model

```bash
# Example — adjust the source path to wherever your .pkl lives
cp /path/to/your/eeg_model.pkl  backend/model/eeg_model.pkl
cp /path/to/your/scaler.pkl     backend/model/scaler.pkl   # only if you have a separate scaler
```

> If your scikit-learn Pipeline already includes the scaler as the first step,
> you only need `eeg_model.pkl` and can skip `scaler.pkl`.

---

## Run the server

```bash
python app.py
```

You should see:

```
✅ Model loaded from model/eeg_model.pkl
 * Running on http://0.0.0.0:5000
```

If the model file is missing, it starts in **DEMO MODE** — the frontend still
works and returns mock predictions based on signal energy.

---

## Endpoints

| Method | Path              | Description                          |
|--------|-------------------|--------------------------------------|
| GET    | `/health`         | Check if server + model are ready    |
| POST   | `/predict`        | Classify one 501-feature EEG window  |
| POST   | `/predict/batch`  | Classify multiple windows at once    |

### POST `/predict`

Request:
```json
{ "input": [0.12, -3.44, ..., 1.02] }   // 501 floats
```

Response:
```json
{
  "prediction":  1,
  "label":       "Fatigued",
  "confidence":  0.873,
  "demo_mode":   false
}
```

`prediction` is `0` (Alert) or `1` (Fatigued), matching your training labels.

---

## Frontend integration

Your `LiveEEGPage.jsx` already calls `http://127.0.0.1:5000/predict` every
3 seconds when enough data is buffered — no changes needed on the frontend side.

Make sure the prediction UI block is **inside** the component's return statement
(move the JSX that renders `{prediction && ...}` inside the `<div>` before the
closing tag of `LiveEEGPage`).

---

## Saving your model (scikit-learn example)

```python
import pickle

# After training:
with open("backend/model/eeg_model.pkl", "wb") as f:
    pickle.dump(your_trained_model, f)

# If you have a separate scaler:
with open("backend/model/scaler.pkl", "wb") as f:
    pickle.dump(your_scaler, f)
```
