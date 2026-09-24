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





// for client page
router.get("/:id", showFigure);

router.put("/admin/figures/:id", updateFigure)
router.get("/admin/figures", getFigures);
router.get("/admin/figures/new", getNewForm);
router.post("/admin/figures", createFigure);

router.get("/admin/figures/:id/edit", getEditForm);

router.delete("/admin/figures/:id", deleteFigure)

router.get("/admin/figures/search", searchFigure);





export default router;
