import cron from "node-cron";
import Vacancy from "../models/Vacancy.js";
import { fetchOfficialVacancies } from "../services/vacancyFetcher.js";

export async function runVacancySync() {
  const { items, sources } = await fetchOfficialVacancies();
  let newlyDetected = 0;

  for (const item of items) {
    const result = await Vacancy.updateOne(
      { force: item.force, title: item.title },
      {
        $setOnInsert: {
          force: item.force,
          title: item.title,
          eligibility: item.eligibility,
          lastDate: item.lastDate,
          sourceUrl: item.sourceUrl,
          status: "PENDING_APPROVAL",
          sourceType: "AUTO_SYNC",
        },
      },
      { upsert: true }
    );

    if (result.upsertedCount > 0) newlyDetected += 1;
  }

  const expired = await Vacancy.updateMany(
    { lastDate: { $ne: null, $lt: new Date() }, status: "ACTIVE" },
    { $set: { status: "CLOSED" } }
  );

  const result = {
    checked: items.length,
    newlyDetected,
    expiredClosed: expired.modifiedCount,
    sources,
  };
  console.log("[Vacancy Sync]", result);
  return result;
}

export function startVacancyCron() {
  cron.schedule("0 * * * *", () => {
    runVacancySync().catch((error) => {
      console.error("[Vacancy Sync Error]:", error.message);
    });
  });
}