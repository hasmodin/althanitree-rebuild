import express from "express";
const router = express.Router();

import {
  getNewForm,
  getEditForm,
  showFigure,
  getFigures,
  searchFigure,
  createFigure
} from "../controllers/figureControllers.js";





// for client page
router.get("/:id", showFigure);


router.get("/admin/figures", getFigures);
router.get("/admin/figures/new", getNewForm);
router.post("/admin/figures", createFigure);
router.get("/admin/figures/:id/edit", getEditForm);

router.get("/admin/figures/search", searchFigure);





export default router;
