// Mock data for when backend is unavailable
export const MOCK_FARMERS = [
  { _id: "farmer_0", name: "Harpreet Singh", aadhaar: "1234-5678-9012", phone: "+91-98765-43210", district: "ludhiana", state: "Punjab", landArea: 5, upiId: "harpreet@upi", kycVerified: true, language: "pa", createdAt: "2026-02-15" },
  { _id: "farmer_1", name: "Rajesh Kumar", aadhaar: "2345-6789-0123", phone: "+91-87654-32109", district: "amritsar", state: "Punjab", landArea: 3, upiId: "rajesh@upi", kycVerified: true, language: "hi", createdAt: "2026-02-20" },
  { _id: "farmer_2", name: "Sunil Patil", aadhaar: "3456-7890-1234", phone: "+91-76543-21098", district: "pune", state: "Maharashtra", landArea: 8, upiId: "sunil@upi", kycVerified: false, language: "en", createdAt: "2026-03-01" },
  { _id: "farmer_3", name: "Amit Verma", aadhaar: "4567-8901-2345", phone: "+91-65432-10987", district: "lucknow", state: "Uttar Pradesh", landArea: 4, upiId: "amit@upi", kycVerified: true, language: "hi", createdAt: "2026-03-05" },
  { _id: "farmer_4", name: "Gurpreet Kaur", aadhaar: "5678-9012-3456", phone: "+91-54321-09876", district: "patiala", state: "Punjab", landArea: 6, upiId: "gurpreet@upi", kycVerified: true, language: "pa", createdAt: "2026-03-10" },
  { _id: "farmer_5", name: "Priya Sharma", aadhaar: "6789-0123-4567", phone: "+91-43210-98765", district: "jaipur", state: "Rajasthan", landArea: 10, upiId: "priya@upi", kycVerified: true, language: "hi", createdAt: "2026-03-12" },
];

export const MOCK_POLICIES = [
  { _id: "policy_0", farmerId: "farmer_0", crop: "wheat", season: "rabi", district: "ludhiana", state: "Punjab", premium: 200, coverageAmount: 15000, rainfallThreshold: 20, temperatureThreshold: 45, status: "active", payoutTriggered: false, payoutAmount: 0, startDate: "2026-01-15", endDate: "2026-06-15", createdAt: "2026-01-15" },
  { _id: "policy_1", farmerId: "farmer_1", crop: "rice", season: "kharif", district: "amritsar", state: "Punjab", premium: 350, coverageAmount: 25000, rainfallThreshold: 30, temperatureThreshold: 42, status: "active", payoutTriggered: false, payoutAmount: 0, startDate: "2026-02-01", endDate: "2026-07-01", createdAt: "2026-02-01" },
  { _id: "policy_2", farmerId: "farmer_2", crop: "soybean", season: "kharif", district: "pune", state: "Maharashtra", premium: 150, coverageAmount: 12000, rainfallThreshold: 25, temperatureThreshold: 40, status: "active", payoutTriggered: false, payoutAmount: 0, startDate: "2026-02-15", endDate: "2026-07-15", createdAt: "2026-02-15" },
  { _id: "policy_3", farmerId: "farmer_3", crop: "wheat", season: "rabi", district: "lucknow", state: "Uttar Pradesh", premium: 250, coverageAmount: 18000, rainfallThreshold: 15, temperatureThreshold: 44, status: "active", payoutTriggered: false, payoutAmount: 0, startDate: "2026-01-20", endDate: "2026-06-20", createdAt: "2026-01-20" },
  { _id: "policy_4", farmerId: "farmer_4", crop: "rice", season: "kharif", district: "patiala", state: "Punjab", premium: 300, coverageAmount: 22000, rainfallThreshold: 35, temperatureThreshold: 43, status: "triggered", payoutTriggered: true, payoutAmount: 22000, startDate: "2026-01-10", endDate: "2026-06-10", createdAt: "2026-01-10", payoutDate: "2026-03-20", txHash: "0xabc123def456" },
  { _id: "policy_5", farmerId: "farmer_5", crop: "cotton", season: "kharif", district: "jaipur", state: "Rajasthan", premium: 400, coverageAmount: 30000, rainfallThreshold: 10, temperatureThreshold: 46, status: "active", payoutTriggered: false, payoutAmount: 0, startDate: "2026-02-10", endDate: "2026-07-10", createdAt: "2026-02-10" },
];

export const MOCK_PAYOUTS = [
  { _id: "payout_0", policyId: "policy_4", farmerId: "farmer_4", amount: 22000, triggerReason: "rainfall_below_threshold", triggerValue: 8, threshold: 35, method: "upi", upiId: "gurpreet@upi", txHash: "0xabc123def456", status: "completed", createdAt: "2026-03-20" },
];

export const DISTRICTS = {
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

export function generateMockWeather(districtId) {
  const district = DISTRICTS[districtId];
  if (!district) return null;
  const month = new Date().getMonth();
  const isKharif = month >= 5 && month <= 10;
  const baseRainfall = isKharif ? 120 : 15;
  const rainfall = Math.max(0, baseRainfall + (Math.random() - 0.5) * 60);
  const baseTemp = isKharif ? 32 : 18;
  const temperature = baseTemp + (Math.random() - 0.5) * 10;
  const humidity = isKharif ? 60 + Math.random() * 30 : 30 + Math.random() * 25;
  return {
    district: districtId,
    state: district.state,
    rainfall: Math.round(rainfall * 10) / 10,
    temperature: Math.round(temperature * 10) / 10,
    humidity: Math.round(humidity),
    windSpeed: Math.round((5 + Math.random() * 20) * 10) / 10,
    description: rainfall > 50 ? "Heavy Rain" : rainfall > 10 ? "Light Rain" : "Clear Sky",
  };
}

export const CROP_DATA = {
  wheat: { emoji: "🌾", name: "Wheat", season: "rabi", basePremium: 200, baseCoverage: 15000 },
  rice: { emoji: "🍚", name: "Rice", season: "kharif", basePremium: 300, baseCoverage: 20000 },
  maize: { emoji: "🌽", name: "Maize", season: "kharif", basePremium: 180, baseCoverage: 12000 },
  cotton: { emoji: "🧵", name: "Cotton", season: "kharif", basePremium: 400, baseCoverage: 30000 },
  sugarcane: { emoji: "🎋", name: "Sugarcane", season: "kharif", basePremium: 350, baseCoverage: 25000 },
  soybean: { emoji: "🫘", name: "Soybean", season: "kharif", basePremium: 150, baseCoverage: 12000 },
};
