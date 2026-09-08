import express from "express";
const router = express.Router();
import {
  getRegisterForm,
  getLoginForm,
  registerUser,
  login,
  logout,
  getForgotPassForm,
  getForgotPasswordForm,
  forgotPassword,
  getChangePasswordForm,
  changePassword,
} from "../controllers/authControllers.js";
import { isLoggedIn } from "../middleware/isLoggedIn.js";


router.get("/login", getLoginForm);
router.get("/register", isLoggedIn, getRegisterForm);
router.post("/register", isLoggedIn, registerUser);
router.post("/login", login);
router.post("/logout", logout);

router.get("/reset-forgot-password", isLoggedIn, getForgotPassForm);
router.get("/change-password", isLoggedIn, getChangePasswordForm);
router.post("/change-password", isLoggedIn, changePassword);
router.get("/forgot-password/:token",  getForgotPasswordForm);
router.post("/forgot-password/:token",  forgotPassword);

export default router;
