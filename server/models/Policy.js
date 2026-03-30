const mongoose = require("mongoose");

const policySchema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: "Farmer", required: true },
  crop: { type: String, required: true, enum: ["wheat", "rice", "maize", "cotton", "sugarcane", "soybean"] },
  season: { type: String, required: true, enum: ["kharif", "rabi"] },
  district: { type: String, required: true },
  state: { type: String, required: true },
  premium: { type: Number, required: true },
  coverageAmount: { type: Number, required: true },
  rainfallThreshold: { type: Number, required: true }, // mm — payout if below this
  temperatureThreshold: { type: Number }, // °C — payout if above this
  status: { type: String, default: "active", enum: ["active", "triggered", "expired", "cancelled"] },
  payoutTriggered: { type: Boolean, default: false },
  payoutAmount: { type: Number, default: 0 },
  payoutDate: { type: Date },
  txHash: { type: String }, // blockchain transaction hash
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Policy", policySchema);
