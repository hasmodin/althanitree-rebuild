import bucket from "../config/gcpCloudConfig.js";
import {randomUUID} from "crypto";


export const uploadToGCS = async (fileBuffer, mimetype, originalname) => {
  return new Promise((resolve, reject) => {
   const ext = originalname.split(".").pop();
    const filename = `${randomUUID()}.${ext}`;

  const blob = bucket.file(filename);
  const blobStream = blob.createWriteStream({
    resumable:false,
    contentType: mimetype
  })

  blobStream.on('error', (err) => reject(err));
  blobStream.on('finish', () => {
    const publicUrl = `http://storage.googleapis.com/${bucket.name}/${filename}`;
    resolve(publicUrl)
  });
  blobStream.end(fileBuffer);

  })
}

export const deleteFromGoogle = async(filename) =>{
  if(!filename) return;
  return bucket.file(filename).delete();
}
