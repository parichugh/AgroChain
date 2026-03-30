// Simulated weather service using OpenWeatherMap-style data
// For MVP: returns realistic mock data. In production, replace with real API calls.

const WeatherLog = require("../models/WeatherLog");

// Indian districts with coordinates for weather lookup
const DISTRICTS = {
  ludhiana: { lat: 30.9, lon: 75.85, state: "Punjab" },
  amritsar: { lat: 31.63, lon: 74.87, state: "Punjab" },
  patiala: { lat: 30.34, lon: 76.38, state: "Punjab" },
  bathinda: { lat: 30.21, lon: 74.95, state: "Punjab" },
  pune: { lat: 18.52, lon: 73.85, state: "Maharashtra" },
  nagpur: { lat: 21.15, lon: 79.09, state: "Maharashtra" },
  lucknow: { lat: 26.85, lon: 80.95, state: "Uttar Pradesh" },
  varanasi: { lat: 25.32, lon: 82.99, state: "Uttar Pradesh" },
  jaipur: { lat: 26.92, lon: 75.78, state: "Rajasthan" },
  indore: { lat: 22.72, lon: 75.86, state: "Madhya Pradesh" },
};

// Simulated weather generator (realistic ranges based on season)
function generateMockWeather(districtId) {
  const district = DISTRICTS[districtId];
  if (!district) return null;

  const month = new Date().getMonth(); // 0-11
  const isKharif = month >= 5 && month <= 10; // June-October (monsoon)

  // Rainfall: higher in kharif, lower in rabi
  const baseRainfall = isKharif ? 120 : 15;
  const rainfall = Math.max(0, baseRainfall + (Math.random() - 0.5) * 60);

  // Temperature: varies by season
  const baseTemp = isKharif ? 32 : 18;
  const temperature = baseTemp + (Math.random() - 0.5) * 10;

  // Humidity
  const humidity = isKharif ? 60 + Math.random() * 30 : 30 + Math.random() * 25;

  return {
    district: districtId,
    state: district.state,
    rainfall: Math.round(rainfall * 10) / 10,
    temperature: Math.round(temperature * 10) / 10,
    humidity: Math.round(humidity),
    windSpeed: Math.round((5 + Math.random() * 20) * 10) / 10,
    description: rainfall > 50 ? "Heavy Rain" : rainfall > 10 ? "Light Rain" : "Clear Sky",
    source: "mock_openweathermap",
    timestamp: new Date(),
  };
}

// Fetch weather for all tracked districts
async function fetchAllWeather() {
  const results = [];
  for (const districtId of Object.keys(DISTRICTS)) {
    const data = generateMockWeather(districtId);
    if (data) {
      try {
        const log = new WeatherLog(data);
        await log.save();
      } catch (e) {
        // DB might not be connected, that's ok for demo
      }
      results.push(data);
    }
  }
  return results;
}

// Fetch weather for a single district
async function fetchDistrictWeather(districtId) {
  const data = generateMockWeather(districtId);
  if (data) {
    try {
      const log = new WeatherLog(data);
      await log.save();
    } catch (e) {}
  }
  return data;
}

// Get latest weather from DB (or generate fresh)
async function getLatestWeather(districtId) {
  try {
    const latest = await WeatherLog.findOne({ district: districtId })
      .sort({ timestamp: -1 })
      .lean();
    if (latest && Date.now() - latest.timestamp.getTime() < 3600000) {
      return latest; // Return cached if less than 1 hour old
    }
  } catch (e) {}
  return fetchDistrictWeather(districtId);
}

module.exports = {
  DISTRICTS,
  generateMockWeather,
  fetchAllWeather,
  fetchDistrictWeather,
  getLatestWeather,
};
