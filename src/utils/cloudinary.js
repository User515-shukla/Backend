import {v2 as cloudinary} from "cloudinary";
import fs from "fs";

cloudinary.config({ 
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
    api_key: process.env.CLOUDINARY_API_KEY, 
    api_secret: process.env.CLOUDINARY_API_SECRET // Click 'View API Keys' above to copy your API secret
});

const uploadOnCloudinary=async(localfilePath)=>{
    try{
        if(!localfilePath) return null;
        // Upload the file to Cloudinary
        const response = await cloudinary.uploader.upload(localfilePath,{
            resource_type:"auto"
        })
        // file has been uploaded succesfully
        //console.log("File uploaded to Cloudinary:", response.url);
        fs.unlinkSync(localfilePath)
        return response;
    } catch (error) {
         console.log("cloudinary Error:",error);
        fs.unlinkSync(localfilePath);
        // remove the locally saved temporary files as the upload operaton get failed
        return null;
    }

}
export {uploadOnCloudinary}