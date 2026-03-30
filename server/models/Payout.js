const mongoose = require("mongoose");

const payoutSchema = new mongoose.Schema({
  policyId: { type: mongoose.Schema.Types.ObjectId, ref: "Policy", required: true },
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: "Farmer", required: true },
  amount: { type: Number, required: true },
  triggerReason: { type: String, required: true }, // e.g., "rainfall_below_threshold"
  triggerValue: { type: Number }, // actual weather value that triggered
  threshold: { type: Number }, // the threshold that was breached
  method: { type: String, default: "upi", enum: ["upi", "wallet", "bank"] },
  upiId: { type: String },
  txHash: { type: String },
  status: { type: String, default: "completed", enum: ["pending", "processing", "completed", "failed"] },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Payout", payoutSchema);
