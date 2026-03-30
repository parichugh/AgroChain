// Trigger check job — runs periodically to check weather against policy thresholds
const Policy = require("../models/Policy");
const { getLatestWeather } = require("../services/weatherService");
const { executePayout } = require("../services/payoutService");

async function checkTriggers() {
  console.log("🔍 Running trigger check...");

  try {
    const activePolicies = await Policy.find({ status: "active" });
    let triggeredCount = 0;

    for (const policy of activePolicies) {
      const weather = await getLatestWeather(policy.district);
      if (!weather) continue;

      // Check rainfall threshold (trigger if BELOW threshold — drought)
      if (weather.rainfall < policy.rainfallThreshold) {
        console.log(
          `⚡ TRIGGER: ${policy.district} rainfall ${weather.rainfall}mm < ${policy.rainfallThreshold}mm threshold`
        );
        await executePayout(
          policy._id,
          "rainfall_below_threshold",
          weather.rainfall,
          policy.rainfallThreshold
        );
        triggeredCount++;
        continue;
      }

      // Check temperature threshold (trigger if ABOVE threshold — heat wave)
      if (policy.temperatureThreshold && weather.temperature > policy.temperatureThreshold) {
        console.log(
          `⚡ TRIGGER: ${policy.district} temp ${weather.temperature}°C > ${policy.temperatureThreshold}°C threshold`
        );
        await executePayout(
          policy._id,
          "temperature_above_threshold",
          weather.temperature,
          policy.temperatureThreshold
        );
        triggeredCount++;
      }
    }

    console.log(`✅ Trigger check complete. ${triggeredCount} payouts triggered out of ${activePolicies.length} policies.`);
    return { checked: activePolicies.length, triggered: triggeredCount };
  } catch (err) {
    console.error("Trigger check error:", err);
    return { checked: 0, triggered: 0, error: err.message };
  }
}

module.exports = { checkTriggers };
