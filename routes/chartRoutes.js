import express from "express";
const router = express.Router();
import {isLoggedIn} from "../middleware/isLoggedIn.js"
import upload from "../middleware/upload.js";

import {
  getChartIndex,
  getNew,
  getEditForm,
  createChart,
  deleteChart,
  updateChart
} from "../controllers/chartControllers.js";

router.get("/", getChartIndex);
router.get("/new", getNew);
router.post("/", upload.single("image"), createChart);
router.get("/:id/edit",  getEditForm);
router.put("/:di", updateChart);
router.delete("/:id", deleteChart)

export default router;
