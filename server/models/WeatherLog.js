const mongoose = require("mongoose");

const weatherLogSchema = new mongoose.Schema({
  district: { type: String, required: true },
  state: { type: String, required: true },
  rainfall: { type: Number }, // mm
  temperature: { type: Number }, // °C
  humidity: { type: Number }, // %
  windSpeed: { type: Number },
  description: { type: String },
  source: { type: String, default: "openweathermap" },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model("WeatherLog", weatherLogSchema);
