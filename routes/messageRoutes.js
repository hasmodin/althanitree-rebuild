import express from "express";
const router = express.Router();
import upload from "../middleware/upload.js";

import {
  getAllMessage,
  getMessagesByStatus,
  getEditForm,
  updateMessage,
  createMessage,
  deleteMessage,
} from "../controllers/messageControllers.js";

router.post("/:id", upload.single("photo"), createMessage);

router.get("/admin/messages", getAllMessage);

router.get("/admin/messages/:id/edit", getEditForm);
router.put("/admin/messages/:id", updateMessage);
router.delete("/admin/messages/:id", deleteMessage);
router.get("/admin/messages/status/:status", getMessagesByStatus);

export default router;
