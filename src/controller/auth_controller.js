import { uploadToCloudinary } from "../../utils/cloudinary.js";
import fs from "fs";
import { User } from "../models/user.js";

export const registerController = async (req, res) => {
    const { username, email, password } = req.body;

    if ([username, email, password].some((field) => field?.trim() === "")) {
        return res.status(400).json({ message: "All fields are required." })
    }

    const existingUser = await User.findOne({
        $or: [{ username, email }],
    });

    if (existingUser) {
        return res.status(409).json("User is already exists.")
    };

    try {
        let profile_photo = "";
        let cover_photo = "";

        const profile_photo_path = req.files.profile_photo[0].path;
        const cover_photo_path = req.files.cover_photo[0].path;

        if (profile_photo_path && cover_photo_path) {
            profile_photo = await uploadToCloudinary(profile_photo_path);
            cover_photo = await uploadToCloudinary(cover_photo_path);
        };

        const newUser = await User.create({
            username,
            email,
            password,
            profile_photo,
            cover_photo
        });

        const createdUser = await User.findById(newUser._id).select("-password -refreshToken");
        return res.status(200).json({ userInfo: createdUser, message: "Created user successfully." });

    } catch (error) {
        console.log(error);
        fs.unlinkSync(profile_photo_path);
        fs.unlinkSync(cover_photo_path);
    }



}