import express from "express";
import { sendOtpController, 
    verifyOtpController,
    registerUserController,
    logoutController,
    getProfileController,
    refreshTokenController, 
    verifyEmailController} from "../controllers/userAuth.controller.js";
import { verifyAccessToken } from "../utils/tokens.utils.js";
import { authMiddleware } from "../middlewares/authMiddleware.js"

const router = express.Router();

router.post("/request-otp", sendOtpController);
router.post("/verify-otp", verifyOtpController);
router.post("/register", registerUserController);
router.post("/verify-email", verifyEmailController);
router.post("/refresh-token", refreshTokenController);
router.post("/logout",authMiddleware, logoutController);
router.get("/profile", authMiddleware, getProfileController);


export default router;