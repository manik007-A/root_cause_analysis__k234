import { useState } from "react";

function App() {
  const [incident, setIncident] = useState("");
  const [logs, setLogs] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([
    {
      title: "Login fail",
      incident: "Users unable to login",
      logs: "Database timeout error",
      result: "Root Cause: DB issue\nSolution: Restart DB",
    },
    {
      title: "CPU issue",
      incident: "Website is slow",
      logs: "CPU usage 95%",
      result: "Root Cause: High CPU usage\nSolution: Optimize process",
    },
    {
      title: "API delay",
      incident: "API response delayed",
      logs: "Timeout and memory spike",
      result: "Root Cause: Server overload\nSolution: Scale resources",
    },
  ]);
  const analyze = async () => {
  try {
    if (!incident || !logs) {
      alert("Please enter both fields");
      return;
    }

    setLoading(true);

    const response = await fetch("http://127.0.0.1:8000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ incident, logs }),
    });

    const data = await response.json();

    // ✅ FIX ONLY HERE
    setResult(data.result);

    const newItem = {
      title: incident.length > 20 ? incident.slice(0, 20) + "..." : incident,
      incident,
      logs,
      result: data.result, // ✅ FIX
    };

    setHistory([newItem, ...history]);
    setLoading(false);
  } catch (error) {
    console.error(error);
    alert("Backend connection error");
    setLoading(false);
  }
};

  const loadHistory = (item) => {
    setIncident(item.incident);
    setLogs(item.logs);
    setResult(item.result);
  };

  return (
    <div style={styles.page}>
      <div style={styles.appShell}>
        <aside style={styles.sidebar}>
          <div>
            <h2 style={styles.logo}>⚡ Root Cause Analyzer Pro</h2>

            <div style={styles.menu}>
              <div style={styles.menuItem}>🏠 Dashboard</div>
              <div style={styles.menuItem}>➕ New</div>
              <div style={styles.menuItem}>🕘 History</div>
              <div style={styles.menuItem}>⚙ Settings</div>
            </div>
          </div>

          <div>
            <h3 style={styles.sideTitle}>Recent Cases</h3>
            {history.map((item, index) => (
              <div
                key={index}
                style={styles.historyCard}
                onClick={() => loadHistory(item)}
              >
                • {item.title}
              </div>
            ))}
          </div>
        </aside>

        <main style={styles.main}>
          <div style={styles.topCard}>
            <h1 style={styles.heading}>Incident Description</h1>
            <textarea
              style={styles.textarea}
              placeholder="Website is slow for all users"
              value={incident}
              onChange={(e) => setIncident(e.target.value)}
            />

            <h1 style={styles.heading}>System Logs</h1>
            <textarea
              style={styles.textarea}
              placeholder="CPU usage 95%, DB timeout"
              value={logs}
              onChange={(e) => setLogs(e.target.value)}
            />

            <button style={styles.button} onClick={analyze}>
              {loading ? "Analyzing..." : "Analyze Incident"}
            </button>
          </div>

          <div style={styles.bottomGrid}>
            <div style={styles.resultCard}>
              <h2 style={styles.cardTitle}>Analysis Result</h2>
              <pre style={styles.resultText}>
                {result || "Root Cause and Solution will appear here..."}
              </pre>
            </div>

            <div style={styles.insightCard}>
              <h2 style={styles.cardTitle}>Extra Insights</h2>
              <p style={styles.insightText}>• Severity: High</p>
              <p style={styles.insightText}>• Confidence: 92%</p>
              <p style={styles.insightText}>• Service: Web Server</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top left, #111827, #0f172a 45%, #020617 100%)",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    boxSizing: "border-box",
  },
  appShell: {
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    gap: "20px",
    minHeight: "calc(100vh - 40px)",
  },
  sidebar: {
    background: "rgba(15, 23, 42, 0.95)",
    border: "1px solid rgba(56, 189, 248, 0.25)",
    borderRadius: "24px",
    padding: "24px",
    boxShadow: "0 0 25px rgba(34, 211, 238, 0.12)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  logo: {
    fontSize: "26px",
    lineHeight: "1.3",
    marginBottom: "28px",
    color: "#67e8f9",
  },
  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  menuItem: {
    background: "rgba(30, 41, 59, 0.9)",
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(99, 102, 241, 0.25)",
    cursor: "pointer",
    color: "#e2e8f0",
    fontWeight: "bold",
  },
  sideTitle: {
    marginBottom: "14px",
    color: "#a5f3fc",
  },
  historyCard: {
    background: "rgba(30, 41, 59, 0.9)",
    padding: "12px 14px",
    borderRadius: "12px",
    marginBottom: "10px",
    cursor: "pointer",
    border: "1px solid rgba(34, 211, 238, 0.15)",
    color: "#cbd5e1",
  },
  main: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  topCard: {
    background: "rgba(15, 23, 42, 0.88)",
    border: "1px solid rgba(129, 140, 248, 0.25)",
    borderRadius: "24px",
    padding: "28px",
    boxShadow: "0 0 30px rgba(99, 102, 241, 0.12)",
  },
  heading: {
    fontSize: "24px",
    marginBottom: "12px",
    color: "#e0f2fe",
  },
  textarea: {
    width: "100%",
    minHeight: "120px",
    marginBottom: "22px",
    padding: "16px",
    borderRadius: "16px",
    border: "1px solid rgba(148, 163, 184, 0.25)",
    background: "rgba(30, 41, 59, 0.95)",
    color: "#fff",
    fontSize: "15px",
    resize: "vertical",
    boxSizing: "border-box",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "16px",
    borderRadius: "16px",
    border: "none",
    cursor: "pointer",
    fontSize: "17px",
    fontWeight: "bold",
    color: "#fff",
    background: "linear-gradient(90deg, #06b6d4, #8b5cf6)",
    boxShadow: "0 0 20px rgba(139, 92, 246, 0.35)",
  },
  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "20px",
  },
  resultCard: {
    background: "rgba(15, 23, 42, 0.88)",
    border: "1px solid rgba(34, 197, 94, 0.2)",
    borderRadius: "24px",
    padding: "24px",
    boxShadow: "0 0 25px rgba(34, 197, 94, 0.1)",
  },
  insightCard: {
    background: "rgba(15, 23, 42, 0.88)",
    border: "1px solid rgba(250, 204, 21, 0.18)",
    borderRadius: "24px",
    padding: "24px",
    boxShadow: "0 0 25px rgba(250, 204, 21, 0.08)",
  },
  cardTitle: {
    marginTop: 0,
    marginBottom: "14px",
    color: "#f8fafc",
  },
  resultText: {
    margin: 0,
    whiteSpace: "pre-wrap",
    color: "#cbd5e1",
    fontSize: "15px",
    lineHeight: "1.7",
    minHeight: "180px",
    fontFamily: "Consolas, monospace",
  },
  insightText: {
    color: "#cbd5e1",
    marginBottom: "12px",
    fontSize: "15px",
  },
};

export default App;