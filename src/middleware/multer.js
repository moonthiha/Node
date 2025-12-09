import multer from "multer";

const storage = multer.diskStorage({
    destination : function(req,file,cb){
        cb(null,"./public");
    },
    filename : function(req,file,cb){
        const nameSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
        const fileExtension = file.originalname.split(".")[1];
        const fileNameWithFileExtension = `${file.fieldname}-${nameSuffix}.${fileExtension}`;
        cb(null, fileNameWithFileExtension);
    }
});

export const upload = multer({storage : storage});
