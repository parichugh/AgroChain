const mongoose = require("mongoose");

const farmerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  aadhaar: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  district: { type: String, required: true },
  state: { type: String, required: true },
  landArea: { type: Number, required: true }, // in acres
  landRecord: { type: String }, // document reference
  walletAddress: { type: String }, // blockchain wallet
  upiId: { type: String },
  kycVerified: { type: Boolean, default: false },
  agentId: { type: mongoose.Schema.Types.ObjectId, ref: "Agent" },
  language: { type: String, default: "en" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Farmer", farmerSchema);
