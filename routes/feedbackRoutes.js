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


router.get("/feedbacks", getFeedbackForm);
router.post("/feedbacks", createFeedback)
router.get("/admin/feedbacks", getAllFeedbacks);
router.get("/admin/feedbacks/status/:status", getFeedbackByStatus);
router.get("/admin/feedbacks/:id/edit", getFeedbackById);
router.put("/admin/feedbacks/:id", updateFeedback);
router.delete("/admin/feedbacks/:id", deleteFeedback);

export default router;
