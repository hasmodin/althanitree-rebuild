import express from "express";
const router = express.Router();
import {isLoggedIn} from "../middleware/isLoggedIn.js"
import upload from "../middleware/upload.js";
import Chart from "../models/Charts.js";

import {
  getChartIndex,
  getNew,
  getEditForm,
  createChart,
  deleteChart,
  updateChart
} from "../controllers/chartControllers.js";
import { is } from "zod/locales";

// router.use( async (req, res, next) => {
//   try {
//     res.locals.charts = await Chart.findAll({raw: true});
//     console.log("middleware charts :", res.locals.charts)
//     next();
//   } catch (error) {
//     console.log("Error fetching charts for router: ", error)
//     res.locals.charts = [];
//     next();
//   }
// })

router.get("/", isLoggedIn, getChartIndex);
router.get("/new", isLoggedIn, getNew);
router.post("/", isLoggedIn, upload.single("image"), createChart);
router.get("/:id/edit", isLoggedIn,  getEditForm);
router.put("/:di",isLoggedIn, updateChart);
router.delete("/:id", isLoggedIn, deleteChart)

export default router;
