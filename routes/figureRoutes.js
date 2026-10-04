import express from "express";
const router = express.Router();

import {
  getNewForm,
  getEditForm,
  showFigure,
  getFigures,
  searchFigure,
  createFigure,
  updateFigure,
  deleteFigure
  
} from "../controllers/figureControllers.js";
import { isLoggedIn } from "../middleware/isLoggedIn.js";





// for client page
router.get("/:id", showFigure);

router.put("/admin/figures/:id", isLoggedIn, updateFigure)
router.get("/admin/figures", isLoggedIn, getFigures);
router.get("/admin/figures/new", isLoggedIn, getNewForm);
router.post("/admin/figures", isLoggedIn, createFigure);

router.get("/admin/figures/:id/edit", isLoggedIn, getEditForm);

router.delete("/admin/figures/:id", isLoggedIn, deleteFigure)

router.get("/admin/figures/search", searchFigure);





export default router;
