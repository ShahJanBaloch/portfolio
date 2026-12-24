import { Router } from "express";
import { seedDatabase } from "../controllers/seed.controller";

const router = Router();

router.post("/seed", seedDatabase);

export default router;