import { Router } from "express";
import {
  createCertificateSchema,
  updateCertificateSchema,
} from "../validators/certificate.validator";
import validate from "../middleware/validate";
import * as certificateController from "../controllers/certificate.controller";
import { protect } from "../middleware/auth";

const router = Router();

router.get("/", certificateController.getCertificates);
router.post(
  "/",
  protect,
  validate(createCertificateSchema),
  certificateController.createCertificate,
);
router.put(
  "/:id",
  protect,
  validate(updateCertificateSchema),
  certificateController.updateCertificate,
);
router.delete("/:id", protect, certificateController.deleteCertificate);

export default router;
