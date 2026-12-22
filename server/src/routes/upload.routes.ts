import { Router } from 'express';
import upload from '../services/cloudinary.service';
import { protect } from '../middleware/auth';

const router = Router();

router.post('/', protect, upload.single('image'), (req, res) => {
  res.json({ success: true, message: 'Image uploaded successfully', data: { url: req.file.path } });
});

export default router;