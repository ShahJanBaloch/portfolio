import { Router } from "express";
import {
  contactSubmissionSchema,
  adminLoginSchema,
} from "../validators/misc.validator";
import validate from "../middleware/validate";
import * as miscController from "../controllers/misc.controller";
import { protect } from "../middleware/auth";

const router = Router();

router.post(
  "/contact",
  validate(contactSubmissionSchema),
  miscController.submitContactForm,
);
router.post("/auth/login", validate(adminLoginSchema), miscController.login);
router.post("/auth/logout", miscController.logout);
router.get("/messages", protect, miscController.getMessages);
router.get("/health", miscController.healthCheck);
router.get("/auth/check", protect, miscController.authCheck);
router.get("/stats", protect, miscController.getDashboardStats);

export default router;