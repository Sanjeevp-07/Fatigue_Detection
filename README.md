npm install
npm run dev
```
Open `http://localhost:5173` in **Chrome or Edge** (not Firefox — needed for Web Serial API).

---

## Home Page
This is just your project overview page. It explains:
- What the device does
- The hardware pipeline (AD620 → TL072 → ADS1115 → ESP32)
- Why alpha-band EEG signals indicate fatigue

The two buttons navigate to Live EEG and Data Collect pages.

---

## Live EEG Page

**Option 1 — Real ESP32 (actual brainwave data):**
1. Flash your ESP32 with the code you shared
2. Connect ESP32 to your PC via USB
3. Click **"CONNECT ESP32 (USB Serial)"**
4. A browser popup will ask you to select a COM port — pick your ESP32's port
5. All 3 channel graphs will start scrolling in real time

**Option 2 — Demo Mode (no hardware needed):**
1. Click **"DEMO MODE (Simulated)"**
2. You'll see simulated EEG waves on all 3 channels immediately
3. Good for testing the UI before your hardware is ready

You'll see live **amplitude values in μV** for each channel and the actual **sample rate in Hz** updating every second.

---

## Data Collection Page

This is for collecting the training dataset for your ML model. Follow this exact protocol:

**Step 1 — Before the lecture (Alert state):**
1. Seat the student, attach the EEG headset
2. Type their ID in the **Student ID** field (e.g. `STU_001`)
3. Select **"Pre-Lecture"**
4. Click **"START 15-MIN SESSION"**
5. Ask the student to **close their eyes and sit still**
6. Wait for the 15-minute timer to complete automatically
7. A session entry appears in the table — click **↓ CSV** to save it

**Step 2 — After the lecture (Fatigued state):**
1. Same student, same ID (`STU_001`)
2. Select **"Post-Lecture"**
3. Repeat the same recording process

**Step 3 — Repeat for all 50 students**

At the end you'll have:
- 50 × Pre-Lecture CSV files → **label: Alert (0)**
- 50 × Post-Lecture CSV files → **label: Fatigued (1)**

Click **"EXPORT ALL CSV"** to download everything at once.

---

## CSV File Format

Each exported file looks like this:
```
timestamp_s, ch1_uV, ch2_uV, ch3_uV
0.0000,  45.231, -23.112,  12.445
0.0040,  46.112, -24.003,  13.221
...