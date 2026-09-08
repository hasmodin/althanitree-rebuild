export const deleteFromGoogle = (filename) => async (req, res) => {
  return bucket.file(filename).delete();
};
