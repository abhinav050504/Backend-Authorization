import express from "express"
import { pendingWorker } from "../controllers/pendingWorker.controller.js"
import { loginWorker } from "../controllers/loginWorker.controller.js";
import { upload } from "../middlewares/worker_multer/multerTempCloudUpload.middleware.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { logoutWorker } from "../controllers/logoutWorker.controller.js";




const router = express.Router();

router.post(
    "/register",
    upload,
    pendingWorker
);

router.post("/login", loginWorker);
router.post("/logOut", logoutWorker);

export default router;