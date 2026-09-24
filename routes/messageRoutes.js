import express from "express";
const router = express.Router();

import { getAllMessage, getMessagesByStatus, getEditForm, updateMessage, createMessage} from "../controllers/messageControllers.js";


router.get("/messages", createMessage)
router.get("/admin/messages", getAllMessage);

router.get("/admin/messages/:id/edit", getEditForm);
router.put("/admin/messages/:id", updateMessage);
router.get("/admin/messages/status/:status", getMessagesByStatus);



export default router