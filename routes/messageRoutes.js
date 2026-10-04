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
import { isLoggedIn } from "../middleware/isLoggedIn.js";

router.post("/:id", isLoggedIn, upload.single("photo"), createMessage);

router.get("/admin/messages", isLoggedIn, getAllMessage);

router.get("/admin/messages/:id/edit", isLoggedIn, getEditForm);
router.put("/admin/messages/:id", isLoggedIn, updateMessage);
router.delete("/admin/messages/:id", isLoggedIn, deleteMessage);
router.get("/admin/messages/status/:status",  getMessagesByStatus);

export default router;
