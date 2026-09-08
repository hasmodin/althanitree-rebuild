import express from "express";
const router = express.Router();
import {isLoggedIn} from "../middleware/isLoggedIn.js"

import {
  getChartIndex,
  getNew,
  getEditForm,
  createChart,
} from "../controllers/chartControllers.js";

router.get("/admin/charts", isLoggedIn, getChartIndex);
router.get("/admin/charts/new", isLoggedIn, getNew);
router.post("/admin/charts", isLoggedIn, createChart);
router.get("/admin/charts/:id/edit", isLoggedIn,  getEditForm);

export default router;
