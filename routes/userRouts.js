import express from "express";
const router = express.Router();
import { getAllUsers ,getEditForm,getUserById, updateUser, deleteUser} from "../controllers/userControllers.js";
import { isLoggedIn } from "../middleware/isLoggedIn.js";
import { roleBasedAuth } from "../middleware/roleBasedAuth.js";


router.get("/", isLoggedIn, getAllUsers);
router.get("/:id/edit", getEditForm);
router.get("/:id", getUserById);
router.put("/:id", isLoggedIn, roleBasedAuth("admin"), updateUser);
router.delete("/:id", isLoggedIn, roleBasedAuth("admin"), deleteUser)


export default router