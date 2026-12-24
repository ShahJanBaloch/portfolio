import { Router } from "express";
import projectRoutes from "./project.routes";
import skillRoutes from "./skill.routes";
import certificateRoutes from "./certificate.routes";
import miscRoutes from "./misc.routes";
import uploadRoutes from "./upload.routes";
import seedRoutes from "./seed.routes";

const router = Router();

router.use("/projects", projectRoutes);
router.use("/skills", skillRoutes);
router.use("/certificates", certificateRoutes);
router.use("/upload", uploadRoutes);
router.use("/api", seedRoutes);
router.use(miscRoutes);

export default router;