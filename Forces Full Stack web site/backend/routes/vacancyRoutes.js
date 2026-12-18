import express from "express";
import Vacancy from "../models/Vacancy.js";

const vacancyRoutes = express.Router();

vacancyRoutes.get("/", async (req, res) => {
  try {
    const filter = { status: "ACTIVE" };
    if (req.query.force && req.query.force !== "ALL") {
      filter.force = req.query.force.toUpperCase();
    }

    const vacancies = await Vacancy.find(filter).sort({ lastDate: 1, createdAt: -1 });

    const byForce = { ARMY: 0, NAVY: 0, AIRFORCE: 0 };
    vacancies.forEach((v) => {
      if (byForce[v.force] !== undefined) byForce[v.force] += 1;
    });

    return res.json({
      totalActive: vacancies.length,
      byForce,
      vacancies,
    });
  } catch (err) {
    return res.status(500).json({ message: "Live vacancies load nahi ho sakیں." });
  }
});

export default vacancyRoutes;