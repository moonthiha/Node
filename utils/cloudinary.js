import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import env from "dotenv";

env.config({
    path: ".env",
})

//Configure
cloudinary.config({
    cloud_name: 'mutineer',
    api_key: '672881381385328',
    api_secret: process.env.CLOUDINARY_SECRET_KEY
});

export const uploadToCloudinary = async (filePath) => {
    try {
        if (!filePath) return null;
        const response = await cloudinary.uploader.upload(filePath, {
            resource_type: "auto",
        });
        console.log("Upload to cloudinary completed", response.url);
        fs.unlinkSync(filePath);
        return response.url;

    } catch (error) {
        console.log(error);
        fs.unlinkSync(filePath);
        return null;
    }
}