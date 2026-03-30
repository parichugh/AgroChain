const express = require("express");
const router = express.Router();

// Import models
const Farmer = require("../models/Farmer");
const Policy = require("../models/Policy");
const Payout = require("../models/Payout");
const WeatherLog = require("../models/WeatherLog");

// Import services
const { DISTRICTS, fetchAllWeather, getLatestWeather, generateMockWeather } = require("../services/weatherService");
const { executePayout } = require("../services/payoutService");
const { checkTriggers } = require("../jobs/triggerCheck");

// ===========================
// SEED DATA (for demo mode)
// ===========================
const SEED_FARMERS = [
  { name: "Harpreet Singh", aadhaar: "1234-5678-9012", phone: "+91-98765-43210", district: "ludhiana", state: "Punjab", landArea: 5, upiId: "harpreet@upi", kycVerified: true, language: "pa" },
  { name: "Rajesh Kumar", aadhaar: "2345-6789-0123", phone: "+91-87654-32109", district: "amritsar", state: "Punjab", landArea: 3, upiId: "rajesh@upi", kycVerified: true, language: "hi" },
  { name: "Sunil Patil", aadhaar: "3456-7890-1234", phone: "+91-76543-21098", district: "pune", state: "Maharashtra", landArea: 8, upiId: "sunil@upi", kycVerified: false, language: "en" },
  { name: "Amit Verma", aadhaar: "4567-8901-2345", phone: "+91-65432-10987", district: "lucknow", state: "Uttar Pradesh", landArea: 4, upiId: "amit@upi", kycVerified: true, language: "hi" },
  { name: "Gurpreet Kaur", aadhaar: "5678-9012-3456", phone: "+91-54321-09876", district: "patiala", state: "Punjab", landArea: 6, upiId: "gurpreet@upi", kycVerified: true, language: "pa" },
  { name: "Priya Sharma", aadhaar: "6789-0123-4567", phone: "+91-43210-98765", district: "jaipur", state: "Rajasthan", landArea: 10, upiId: "priya@upi", kycVerified: true, language: "hi" },
];

const SEED_POLICIES = [
  { farmerIdx: 0, crop: "wheat", season: "rabi", district: "ludhiana", state: "Punjab", premium: 200, coverageAmount: 15000, rainfallThreshold: 20, temperatureThreshold: 45, status: "active" },
  { farmerIdx: 1, crop: "rice", season: "kharif", district: "amritsar", state: "Punjab", premium: 350, coverageAmount: 25000, rainfallThreshold: 30, temperatureThreshold: 42, status: "active" },
  { farmerIdx: 2, crop: "soybean", season: "kharif", district: "pune", state: "Maharashtra", premium: 150, coverageAmount: 12000, rainfallThreshold: 25, temperatureThreshold: 40, status: "active" },
  { farmerIdx: 3, crop: "wheat", season: "rabi", district: "lucknow", state: "Uttar Pradesh", premium: 250, coverageAmount: 18000, rainfallThreshold: 15, temperatureThreshold: 44, status: "active" },
  { farmerIdx: 4, crop: "rice", season: "kharif", district: "patiala", state: "Punjab", premium: 300, coverageAmount: 22000, rainfallThreshold: 35, temperatureThreshold: 43, status: "triggered" },
  { farmerIdx: 5, crop: "cotton", season: "kharif", district: "jaipur", state: "Rajasthan", premium: 400, coverageAmount: 30000, rainfallThreshold: 10, temperatureThreshold: 46, status: "active" },
];

// In-memory store for demo mode (when MongoDB is not available)
let demoFarmers = [...SEED_FARMERS.map((f, i) => ({ ...f, _id: `farmer_${i}`, createdAt: new Date(Date.now() - Math.random() * 30 * 86400000) }))];
let demoPolicies = [...SEED_POLICIES.map((p, i) => ({
  ...p,
  _id: `policy_${i}`,
  farmerId: `farmer_${p.farmerIdx}`,
  startDate: new Date(Date.now() - Math.random() * 60 * 86400000),
  endDate: new Date(Date.now() + 90 * 86400000),
  createdAt: new Date(Date.now() - Math.random() * 30 * 86400000),
  payoutTriggered: p.status === "triggered",
  payoutAmount: p.status === "triggered" ? p.coverageAmount : 0,
  payoutDate: p.status === "triggered" ? new Date(Date.now() - Math.random() * 5 * 86400000) : null,
  txHash: p.status === "triggered" ? "0x" + [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join("") : null,
}))];
let demoPayouts = demoPolicies.filter(p => p.status === "triggered").map((p, i) => ({
  _id: `payout_${i}`,
  policyId: p._id,
  farmerId: p.farmerId,
  amount: p.coverageAmount,
  triggerReason: "rainfall_below_threshold",
  triggerValue: Math.round(Math.random() * 10),
  threshold: p.rainfallThreshold,
  method: "upi",
  upiId: demoFarmers[parseInt(p.farmerId.split("_")[1])]?.upiId || "",
  txHash: p.txHash,
  status: "completed",
  createdAt: p.payoutDate,
}));
let demoWeather = Object.keys(DISTRICTS).map(d => generateMockWeather(d));

// ===========================
// FARMER ROUTES
// ===========================

// GET all farmers
router.get("/farmers", async (req, res) => {
  try {
    const farmers = await Farmer.find().lean();
    res.json(farmers.length > 0 ? farmers : demoFarmers);
  } catch {
    res.json(demoFarmers);
  }
});

// GET single farmer
router.get("/farmers/:id", async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.id).lean();
    res.json(farmer || demoFarmers.find(f => f._id === req.params.id) || {});
  } catch {
    res.json(demoFarmers.find(f => f._id === req.params.id) || {});
  }
});

// POST create farmer
router.post("/farmers", async (req, res) => {
  try {
    const farmer = new Farmer(req.body);
    await farmer.save();
    res.status(201).json(farmer);
  } catch (err) {
    // Demo mode fallback
    const newFarmer = { ...req.body, _id: `farmer_${Date.now()}`, createdAt: new Date() };
    demoFarmers.push(newFarmer);
    res.status(201).json(newFarmer);
  }
});

// ===========================
// POLICY ROUTES
// ===========================

// GET all policies
router.get("/policies", async (req, res) => {
  try {
    const policies = await Policy.find().populate("farmerId").lean();
    res.json(policies.length > 0 ? policies : demoPolicies);
  } catch {
    res.json(demoPolicies);
  }
});

// GET policies for a farmer
router.get("/policies/farmer/:farmerId", async (req, res) => {
  try {
    const policies = await Policy.find({ farmerId: req.params.farmerId }).lean();
    res.json(policies.length > 0 ? policies : demoPolicies.filter(p => p.farmerId === req.params.farmerId));
  } catch {
    res.json(demoPolicies.filter(p => p.farmerId === req.params.farmerId));
  }
});

// POST create policy
router.post("/policies", async (req, res) => {
  try {
    const policy = new Policy(req.body);
    await policy.save();
    res.status(201).json(policy);
  } catch {
    const newPolicy = {
      ...req.body,
      _id: `policy_${Date.now()}`,
      status: "active",
      payoutTriggered: false,
      payoutAmount: 0,
      startDate: new Date(),
      endDate: new Date(Date.now() + 180 * 86400000),
      createdAt: new Date(),
    };
    demoPolicies.push(newPolicy);
    res.status(201).json(newPolicy);
  }
});

// ===========================
// WEATHER ROUTES
// ===========================

// GET all current weather
router.get("/weather", async (req, res) => {
  try {
    const weather = await fetchAllWeather();
    res.json(weather);
  } catch {
    demoWeather = Object.keys(DISTRICTS).map(d => generateMockWeather(d));
    res.json(demoWeather);
  }
});

// GET weather for district
router.get("/weather/:district", async (req, res) => {
  try {
    const weather = await getLatestWeather(req.params.district);
    res.json(weather || generateMockWeather(req.params.district));
  } catch {
    res.json(generateMockWeather(req.params.district));
  }
});

// GET districts list
router.get("/districts", (req, res) => {
  res.json(Object.entries(DISTRICTS).map(([id, data]) => ({ id, ...data })));
});

// ===========================
// PAYOUT ROUTES
// ===========================

// GET all payouts
router.get("/payouts", async (req, res) => {
  try {
    const payouts = await Payout.find().populate("farmerId").populate("policyId").lean();
    res.json(payouts.length > 0 ? payouts : demoPayouts);
  } catch {
    res.json(demoPayouts);
  }
});

// ===========================
// TRIGGER CHECK (manual)
// ===========================
router.post("/trigger-check", async (req, res) => {
  try {
    const result = await checkTriggers();
    res.json(result);
  } catch {
    // Demo mode: simulate a trigger
    const demoResult = { checked: demoPolicies.length, triggered: 0, demo: true };
    res.json(demoResult);
  }
});

// ===========================
// ADMIN / ANALYTICS
// ===========================
router.get("/admin/stats", async (req, res) => {
  try {
    const totalFarmers = await Farmer.countDocuments();
    const totalPolicies = await Policy.countDocuments();
    const activePolicies = await Policy.countDocuments({ status: "active" });
    const triggeredPolicies = await Policy.countDocuments({ status: "triggered" });
    const totalPayouts = await Payout.countDocuments();
    const totalPremium = await Policy.aggregate([{ $group: { _id: null, total: { $sum: "$premium" } } }]);
    const totalPaid = await Payout.aggregate([{ $group: { _id: null, total: { $sum: "$amount" } } }]);

    res.json({
      totalFarmers: totalFarmers || demoFarmers.length,
      totalPolicies: totalPolicies || demoPolicies.length,
      activePolicies: activePolicies || demoPolicies.filter(p => p.status === "active").length,
      triggeredPolicies: triggeredPolicies || demoPolicies.filter(p => p.status === "triggered").length,
      totalPayouts: totalPayouts || demoPayouts.length,
      totalPremiumCollected: totalPremium[0]?.total || demoPolicies.reduce((a, p) => a + p.premium, 0),
      totalPayoutDisbursed: totalPaid[0]?.total || demoPayouts.reduce((a, p) => a + p.amount, 0),
    });
  } catch {
    res.json({
      totalFarmers: demoFarmers.length,
      totalPolicies: demoPolicies.length,
      activePolicies: demoPolicies.filter(p => p.status === "active").length,
      triggeredPolicies: demoPolicies.filter(p => p.status === "triggered").length,
      totalPayouts: demoPayouts.length,
      totalPremiumCollected: demoPolicies.reduce((a, p) => a + p.premium, 0),
      totalPayoutDisbursed: demoPayouts.reduce((a, p) => a + p.amount, 0),
    });
  }
});

// Crop-wise analytics
router.get("/admin/crop-stats", (req, res) => {
  const crops = ["wheat", "rice", "maize", "cotton", "sugarcane", "soybean"];
  const stats = crops.map(crop => {
    const cropPolicies = demoPolicies.filter(p => p.crop === crop);
    return {
      crop,
      totalPolicies: cropPolicies.length,
      activePolicies: cropPolicies.filter(p => p.status === "active").length,
      triggered: cropPolicies.filter(p => p.status === "triggered").length,
      premiumCollected: cropPolicies.reduce((a, p) => a + p.premium, 0),
    };
  });
  res.json(stats);
});

// District risk data
router.get("/admin/risk-zones", (req, res) => {
  const zones = Object.entries(DISTRICTS).map(([id, data]) => {
    const districtPolicies = demoPolicies.filter(p => p.district === id);
    const weather = generateMockWeather(id);
    const riskScore = weather.rainfall < 20 ? "high" : weather.rainfall < 50 ? "medium" : "low";
    return {
      district: id,
      ...data,
      activePolicies: districtPolicies.filter(p => p.status === "active").length,
      rainfall: weather.rainfall,
      temperature: weather.temperature,
      riskScore,
    };
  });
  res.json(zones);
});

module.exports = router;
