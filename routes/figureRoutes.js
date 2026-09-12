import express from "express";
const router = express.Router();

import { showFigure } from "../controllers/figureControllers.js";

router.get("/:id", showFigure);

export default router;
