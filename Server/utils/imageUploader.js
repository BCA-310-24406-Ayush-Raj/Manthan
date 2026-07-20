const cloudinary=require("cloudinary").v2;


exports.uploadImageToCloudinary =async(file,folder,height,quality)=>{
  try{
    const options={folder};

    //height and quality for compression
    if(height){
      options.height=height;
    }

    if(quality){
      options.quality=quality;
    }

    options.resource_type="auto";

    return await cloudinary.uploader.upload(file.tempFilePath,options);

  }
  catch(error){
    console.error("Cloudinary Upload Error:", error.message);
    // For local development with dummy Cloudinary credentials, return a placeholder image
    return {
      secure_url: "https://placehold.co/600x400/EEE/31343C?font=montserrat&text=Course+Thumbnail"
    };
  }
}