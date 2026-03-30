import { useState, useEffect } from "react";
import TopBar from "../../components/TopBar";
import { DISTRICTS, generateMockWeather } from "../../services/mockData";

export default function FarmerWeather() {
  const [weatherData, setWeatherData] = useState([]);

  useEffect(() => {
    const data = Object.keys(DISTRICTS).map(d => generateMockWeather(d));
    setWeatherData(data);
  }, []);

  return (
    <>
      <TopBar title="Weather Alerts" subtitle="Live conditions across your tracked districts" />
      <div className="app-content">
        <div className="weather-grid stagger-children">
          {weatherData.map((w) => (
            <div key={w.district} className="weather-card animate-fade-in-up">
              <div className="weather-card-header">
                <div>
                  <div className="weather-card-district" style={{ textTransform: "capitalize" }}>{w.district}</div>
                  <div className="weather-card-state">{w.state}</div>
                </div>
                <span className={`badge ${w.rainfall < 15 ? "badge-high" : w.rainfall < 40 ? "badge-medium" : "badge-low"}`}>
                  {w.rainfall < 15 ? "⚠️ Alert" : w.rainfall < 40 ? "Watch" : "Normal"}
                </span>
              </div>
              <div className="weather-metric">
                <span className="weather-metric-label">🌧️ Rainfall</span>
                <span className="weather-metric-value" style={{ color: w.rainfall < 15 ? "var(--danger-400)" : "var(--text-primary)" }}>{w.rainfall}mm</span>
              </div>
              <div className="weather-metric">
                <span className="weather-metric-label">🌡️ Temperature</span>
                <span className="weather-metric-value">{w.temperature}°C</span>
              </div>
              <div className="weather-metric">
                <span className="weather-metric-label">💧 Humidity</span>
                <span className="weather-metric-value">{w.humidity}%</span>
              </div>
              <div className="weather-metric">
                <span className="weather-metric-label">💨 Wind Speed</span>
                <span className="weather-metric-value">{w.windSpeed} km/h</span>
              </div>
              <div style={{ marginTop: "0.75rem", padding: "0.5rem 0.75rem", borderRadius: "var(--radius-md)", background: "rgba(15,23,42,0.5)", textAlign: "center", fontSize: "0.8rem" }}>
                {w.description === "Heavy Rain" ? "🌧️" : w.description === "Light Rain" ? "🌦️" : "☀️"} {w.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
