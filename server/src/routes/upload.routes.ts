import { Router, Request, Response } from "express";
import upload from "../services/cloudinary.service";
import { protect } from "../middleware/auth";

const router = Router();

router.post(
  "/",
  protect,
  upload.single("image"),
  (req: Request, res: Response) => {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }
    res.json({
      success: true,
      message: "Image uploaded successfully",
      data: { url: req.file.path },
    });
  },
);

export default router;
