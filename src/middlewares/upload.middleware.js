// src/middlewares/upload.middleware.js

import multer from "multer";
import path from "path";
import fs from "fs";

// Folder upload
const uploadPath = "uploads/";
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}

// Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const filename = `${Date.now()}-${file.originalname}`;
    cb(null, filename);
  },
});

// File filter hanya untuk gambar
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Hanya file gambar yang diperbolehkan."), false);
  }
};

// Setup multer instance
const upload = multer({ storage, fileFilter });

// ✅ NAMED EXPORT — ini sangat penting!
export const uploadProductImage = upload.single("img");