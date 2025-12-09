import {Router} from "express"
import { upload } from "../middleware/multer.js";
import { registerController } from "../controller/auth_controller.js";

const route = Router();

route.post("/register",upload.fields([{name:"profile_photo",maxCount:1},{name:"cover_photo"}]),registerController);

export default route;