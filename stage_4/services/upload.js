import multer from "multer";
import env from "../config/env.js";

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, env.ragDataDir);
  },
  filename(req, file, cb) {
    // Appending timestamp prevents overwriting files with identical names
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
});

export default upload;
