export function generateEEGSample(t, state = "awake") {
  const alpha = state === "fatigue" ? 3.5 : 0.8;
  const noise = () => (Math.random() - 0.5) * 40;
  const ch1 =
    alpha * 120 * Math.sin(2 * Math.PI * 10 * t) +
    0.5 * 80 * Math.sin(2 * Math.PI * 20 * t) +
    noise();
  const ch2 =
    alpha * 100 * Math.sin(2 * Math.PI * 10 * t + 0.5) +
    0.4 * 60 * Math.sin(2 * Math.PI * 18 * t) +
    noise();
  const ch3 =
    alpha * 90 * Math.sin(2 * Math.PI * 9 * t + 1.2) +
    0.6 * 70 * Math.sin(2 * Math.PI * 22 * t) +
    noise();
  return { ch1, ch2, ch3, ts: t };
}

export function formatTime(s) {
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export function exportSessionCSV(session) {
  const header = "timestamp_s,ch1_uV,ch2_uV,ch3_uV\n";
  const csv = header + session.data.map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `EEG_${session.studentId}_${session.sessionType}_${session.id}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
