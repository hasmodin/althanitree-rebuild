import express from "express";
const router = express.Router();
import {
  getFeedbackForm,
  getAllFeedbacks,
  getFeedbackById,
  getFeedbackByStatus,
  createFeedback,
  deleteFeedback,
  updateFeedback
} from "../controllers/feedbackControllers.js";
import { isLoggedIn } from "../middleware/isLoggedIn.js";


router.get("/feedbacks", getFeedbackForm);
router.post("/feedbacks", isLoggedIn, createFeedback)
router.get("/admin/feedbacks", isLoggedIn, getAllFeedbacks);
router.get("/admin/feedbacks/status/:status", getFeedbackByStatus);
router.get("/admin/feedbacks/:id/edit", getFeedbackById);
router.put("/admin/feedbacks/:id", isLoggedIn, updateFeedback);
router.delete("/admin/feedbacks/:id", isLoggedIn, deleteFeedback);

export default router;
