import { Router } from "express";
import {
  createProjectSchema,
  updateProjectSchema,
} from "../validators/project.validator";
import validate from "../middleware/validate";
import * as projectController from "../controllers/project.controller";
import { protect } from "../middleware/auth";

const router = Router();

router.get("/", projectController.getProjects);
router.get("/:slug", projectController.getProjectBySlug);
router.post(
  "/",
  protect,
  validate(createProjectSchema),
  projectController.createProject,
);
router.put(
  "/:id",
  protect,
  validate(updateProjectSchema),
  projectController.updateProject,
);
router.delete("/:id", protect, projectController.deleteProject);

export default router;
