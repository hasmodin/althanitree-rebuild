import { Storage } from "@google-cloud/storage";
import multer from "multer";

const storage = new Storage({
  projectId: process.env.CLOUD_PROJECT_ID,
  keyFilename: process.env.CLOUD_KEY_FILE,
});

export const bucket = storage.bucket(process.env.CLOUD_STORAGE_BUCKET);
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
});
