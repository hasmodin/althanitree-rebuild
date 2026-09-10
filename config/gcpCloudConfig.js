import { Storage } from "@google-cloud/storage";


const storage = new Storage({
  projectId: process.env.CLOUD_PROJECT_ID,
  keyFilename: process.env.CLOUD_KEY_FILE,
});

const bucket = storage.bucket(process.env.GCLOUD_STORAGE_BUCKET);

export default bucket;
// export const upload = multer({
//   storage: multer.memoryStorage(),
//   limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
// });
