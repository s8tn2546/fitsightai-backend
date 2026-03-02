import { Router } from "express";
import axios from "axios";
import { mongoAvailable } from "../utils/db.js";

const router = Router();
router.get("/", async (req, res) => {
  let ml = false;
  const base = process.env.ML_SERVICE_URL || "http://127.0.0.1:8001";
  try {
    const r = await axios.get(`${base}/health`, { timeout: 1500 });
    ml = Boolean(r.data && r.data.ok);
  } catch {}
  res.json({
    ok: true,
    service: "backend",
    time: new Date().toISOString(),
    mongo: mongoAvailable(),
    ml,
  });
});
export default router;
