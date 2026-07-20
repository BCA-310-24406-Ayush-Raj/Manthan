require("dotenv").config();
const { uploadImageToCloudinary } = require("./utils/imageUploader");

(async () => {
  console.log("Starting dummy upload...");
  // Fake file object
  const dummyFile = {
    tempFilePath: __filename // Just upload this script itself as a dummy file
  };
  
  try {
    const res = await uploadImageToCloudinary(dummyFile, process.env.FOLDER_NAME);
    console.log("Upload result:", res);
  } catch (err) {
    console.error("Caught error:", err);
  }
  process.exit(0);
})();
