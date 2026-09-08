import express from "express";
const router = express.Router();

import {
  getChartIndex,
  getNew,
  getEditForm,
} from "../controllers/chartControllers.js";

router.get("/admin/charts", getChartIndex);
router.get("/admin/charts/new", getNew);
router.get("/admin/charts/:id/edit", getEditForm);

export default router;
