import { Router } from "express";
import { seedDatabase } from "../controllers/seed.controller";

const router = Router();

router.get("/seed", seedDatabase);
router.post("/seed", seedDatabase);

export default router;