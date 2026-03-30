const API_BASE = "http://localhost:5000/api";

async function fetchJSON(url) {
  try {
    const res = await fetch(`${API_BASE}${url}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn(`API call failed for ${url}, using fallback data`, err);
    return null;
  }
}

export async function getFarmers() {
  return (await fetchJSON("/farmers")) || [];
}

export async function getFarmer(id) {
  return (await fetchJSON(`/farmers/${id}`)) || {};
}

export async function createFarmer(data) {
  try {
    const res = await fetch(`${API_BASE}/farmers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch {
    return { ...data, _id: `farmer_${Date.now()}` };
  }
}

export async function getPolicies() {
  return (await fetchJSON("/policies")) || [];
}

export async function getFarmerPolicies(farmerId) {
  return (await fetchJSON(`/policies/farmer/${farmerId}`)) || [];
}

export async function createPolicy(data) {
  try {
    const res = await fetch(`${API_BASE}/policies`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch {
    return { ...data, _id: `policy_${Date.now()}`, status: "active" };
  }
}

export async function getWeather() {
  return (await fetchJSON("/weather")) || [];
}

export async function getDistrictWeather(district) {
  return (await fetchJSON(`/weather/${district}`)) || {};
}

export async function getDistricts() {
  return (await fetchJSON("/districts")) || [];
}

export async function getPayouts() {
  return (await fetchJSON("/payouts")) || [];
}

export async function triggerCheck() {
  try {
    const res = await fetch(`${API_BASE}/trigger-check`, { method: "POST" });
    return await res.json();
  } catch {
    return { checked: 0, triggered: 0 };
  }
}

export async function getAdminStats() {
  return (await fetchJSON("/admin/stats")) || {};
}

export async function getCropStats() {
  return (await fetchJSON("/admin/crop-stats")) || [];
}

export async function getRiskZones() {
  return (await fetchJSON("/admin/risk-zones")) || [];
}
