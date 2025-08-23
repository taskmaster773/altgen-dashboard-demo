import React, { useState, useEffect } from "react";

const DISCORD_SUPPORT = "https://discord.gg/nQM3MqQEWP";

export default function App() {
  const [alts, setAlts] = useState([
    "VantaSoulz_7:Generated$5065729673",
    "dawufqoc:Generated$2737237",
    "voxbolts22:Generated$8328",
    "wadawq69:Generated$2737327",
    "JackCrystalMystic200:Generated$58375927"
  ]);
  const [usedAlts, setUsedAlts] = useState([]);
  const [role, setRole] = useState("owner"); // Change role here for testing
  const [cooldown, setCooldown] = useState(0);
  const [ownerLogs, setOwnerLogs] = useState([]);
  const [statusClicked, setStatusClicked] = useState({});

  const handleGenerate = () => {
    if (!alts.length) return alert("No more alts available!");
    if (cooldown > 0) return alert(`Please wait ${cooldown}s`);

    const alt = alts[0];
    setAlts(alts.slice(1));
    setUsedAlts([...usedAlts, alt]);

    if (role === "owner") setOwnerLogs([...ownerLogs, `${alt} generated`]);

    // Cooldowns
    let wait = 0;
    if (role === "free role") wait = 86400;
    else if (role === "premium role") wait = 600;
    else if (role === "extreme role") wait = 60;
    setCooldown(wait);
    if (wait > 0) {
      const interval = setInterval(() => {
        setCooldown(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const handleStatusClick = (alt, status) => {
    setStatusClicked({ ...statusClicked, [alt]: status });
    if (role === "owner") {
      setOwnerLogs([...ownerLogs, `Status for ${alt}: ${status}`]);
    }
  };

  const handleSupport = () => {
    window.open(DISCORD_SUPPORT, "_blank");
  };

  const handleResetAlt = (alt) => {
    if (role !== "owner") return alert("Owner only");
    setAlts([...alts, alt]);
    setUsedAlts(usedAlts.filter(a => a !== alt));
    setOwnerLogs([...ownerLogs, `Alt reset: ${alt}`]);
  };

  return (
    <div style={{ backgroundColor: "#000", color: "#fff", minHeight: "100vh", padding: "2rem" }}>
      <h1 style={{ color: "#ff0000" }}>Alt Dashboard</h1>
      <p>Your role: <strong>{role}</strong></p>

      <button
        onClick={handleGenerate}
        style={{ backgroundColor: "#ff0000", color: "#fff", padding: "0.5rem 1rem", marginRight: "1rem" }}
      >
        Generate Alt {cooldown > 0 && `(${cooldown}s)`}
      </button>

      <button
        onClick={handleSupport}
        style={{ backgroundColor: "#000", color: "#ff0000", padding: "0.5rem 1rem" }}
      >
        Support
      </button>

      <div style={{ marginTop: "2rem" }}>
        {usedAlts.map(alt => (
          <div key={alt} style={{ backgroundColor: "#111", padding: "1rem", marginBottom: "1rem" }}>
            <strong>{alt}</strong>
            <div style={{ marginTop: "0.5rem" }}>
              {["Working", "Not Working", "Not Checked"].map(status => (
                <button
                  key={status}
                  onClick={() => handleStatusClick(alt, status)}
                  style={{
                    backgroundColor: statusClicked[alt] === status ? "green" : "#222",
                    color: "#fff",
                    marginRight: "0.5rem",
                    padding: "0.25rem 0.5rem"
                  }}
                >
                  {status}
                </button>
              ))}
              {role === "owner" && (
                <button
                  onClick={() => handleResetAlt(alt)}
                  style={{ backgroundColor: "#ff0000", color: "#fff", marginLeft: "1rem", padding: "0.25rem 0.5rem" }}
                >
                  Reset Alt
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {role === "owner" && (
        <div style={{ marginTop: "2rem", border: "1px solid #ff0000", padding: "1rem" }}>
          <h2 style={{ color: "#ff0000" }}>Owner Logs</h2>
          <ul>
            {ownerLogs.map((log, idx) => <li key={idx}>{log}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
