// Payout service — simulates UPI disbursement
const Payout = require("../models/Payout");
const Policy = require("../models/Policy");
const Farmer = require("../models/Farmer");

async function executePayout(policyId, triggerReason, triggerValue, threshold) {
  try {
    const policy = await Policy.findById(policyId);
    if (!policy || policy.status !== "active") return null;

    const farmer = await Farmer.findById(policy.farmerId);
    if (!farmer) return null;

    // Mark policy as triggered
    policy.status = "triggered";
    policy.payoutTriggered = true;
    policy.payoutAmount = policy.coverageAmount;
    policy.payoutDate = new Date();
    policy.txHash = "0x" + [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join("");
    await policy.save();

    // Create payout record
    const payout = new Payout({
      policyId: policy._id,
      farmerId: farmer._id,
      amount: policy.coverageAmount,
      triggerReason,
      triggerValue,
      threshold,
      method: farmer.upiId ? "upi" : "wallet",
      upiId: farmer.upiId || "",
      txHash: policy.txHash,
      status: "completed",
    });
    await payout.save();

    console.log(`💸 Payout of ₹${policy.coverageAmount} sent to ${farmer.name} (${farmer.upiId || farmer.walletAddress})`);
    return payout;
  } catch (err) {
    console.error("Payout execution error:", err);
    return null;
  }
}

module.exports = { executePayout };
