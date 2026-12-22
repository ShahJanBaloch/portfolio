import { Router } from 'express';
import { createCertificateSchema, updateCertificateSchema } from '../validators/certificate.validator';
import validate from '../middleware/validate';
import * as certificateController from '../controllers/certificate.controller';

const router = Router();

router.get('/', certificateController.getCertificates);
router.post('/', validate(createCertificateSchema), certificateController.createCertificate);
router.put('/:id', validate(updateCertificateSchema), certificateController.updateCertificate);
router.delete('/:id', certificateController.deleteCertificate);

export default router;