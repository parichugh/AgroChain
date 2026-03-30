import { useState, useEffect } from "react";
import TopBar from "../../components/TopBar";
import { DISTRICTS, generateMockWeather } from "../../services/mockData";
import { Activity, RefreshCw } from "lucide-react";

export default function OracleLiveFeed() {
  const [feeds, setFeeds] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const refresh = () => {
    const data = Object.keys(DISTRICTS).map(d => ({ ...generateMockWeather(d), timestamp: new Date() }));
    setFeeds(data);
    setLastUpdated(new Date());
  };

  useEffect(() => { refresh(); }, []);

  // Auto-refresh every 10 seconds
  useEffect(() => {
    const interval = setInterval(refresh, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <TopBar title="Oracle Live Feed" subtitle="Real-time weather data from all monitored districts" />
      <div className="app-content">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div className="pulse-dot"></div>
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              Live — Last updated: {lastUpdated.toLocaleTimeString()}
            </span>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={refresh} id="oracle-refresh-btn">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        <div className="weather-grid stagger-children">
          {feeds.map((w) => (
            <div key={w.district} className="weather-card animate-fade-in-up">
              <div className="weather-card-header">
                <div>
                  <div className="weather-card-district" style={{ textTransform: "capitalize" }}>{w.district}</div>
                  <div className="weather-card-state">{w.state}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Activity size={14} color="var(--primary-400)" />
                  <span style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>
                    {w.timestamp.toLocaleTimeString()}
                  </span>
                </div>
              </div>
              <div className="weather-metric">
                <span className="weather-metric-label">🌧️ Rainfall</span>
                <span className="weather-metric-value" style={{ color: w.rainfall < 15 ? "var(--danger-400)" : w.rainfall < 30 ? "var(--accent-400)" : "var(--primary-400)" }}>
                  {w.rainfall}mm
                </span>
              </div>
              <div className="weather-metric">
                <span className="weather-metric-label">🌡️ Temperature</span>
                <span className="weather-metric-value" style={{ color: w.temperature > 40 ? "var(--danger-400)" : "var(--text-primary)" }}>
                  {w.temperature}°C
                </span>
              </div>
              <div className="weather-metric">
                <span className="weather-metric-label">💧 Humidity</span>
                <span className="weather-metric-value">{w.humidity}%</span>
              </div>
              <div className="weather-metric">
                <span className="weather-metric-label">💨 Wind</span>
                <span className="weather-metric-value">{w.windSpeed} km/h</span>
              </div>
              <div style={{ marginTop: "0.5rem", fontSize: "0.7rem", color: "var(--text-muted)", fontFamily: "monospace" }}>
                Source: Chainlink Oracle • {w.source || "mock_openweathermap"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
