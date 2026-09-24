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


// Hijiri date formatter helper function
export const formatHijiriDate = (hijiriDate) => {
  if(!hijiriDate || typeof hijiriDate !== 'string') return null;
    const parts = hijiriDate.trim().split('/');
    if(parts.length === 3) {
        const [day, month, year] = parts;
        const formattedDay = day.padStart(2, 0);
        const formattedMonth = month.padStart(2, 0);
        return `${year}-${formattedMonth}-${formattedDay}`;
    }
    return hijiriDate;
}