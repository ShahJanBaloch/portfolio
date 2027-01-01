import { Router } from "express";
import { seedDatabase } from "../controllers/seed.controller";
import { protect } from "../middleware/auth";

const router = Router();

router.get("/seed", protect, seedDatabase);
router.post("/seed", protect, seedDatabase);

export default router;