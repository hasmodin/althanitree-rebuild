import { Storage } from "@google-cloud/storage";
import { format } from "util";
const storage = new Storage({projectId:process.env.GCLOUD_PROJECT_ID, keyFilename:process.env.GCLOUD_KEY_FILE});
const bucket = storage.bucket(process.env.GCLOUD_STORAGE_BUCKET);

export const sendToGoogle = (file, folder, imageOnly=false) => {
  return new Promise((resolve, reject) => {
    // Basic type validation, imageOnly is set to true
    if(imageOnly && !file.mimetype.startsWith("/image")) {
      return reject(new Error("Upload file is not an image."));
    }

    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const blob = bucket.file(
      `${folder}${uniqueSuffix}-${file.originalname.replace(/\s/g, "")}`
    );

    const blobStream = blob.createReadStream({
      metadata:{contentType: file.mimetype}
  });
    blobStream.on("error", (err) => reject(err));
    blobStream.on("finish", () => {
      resolve({
        url: format(`https://storage.googleapis.com/${bucket.name}/${blob.name}`),
        gsName: blob.name
      });
    });
    blobStream.end(file.buffer)
  });
}

export const deleteFromGoogle = (filename) => async (req, res) => {
  return bucket.file(filename).delete();
};
