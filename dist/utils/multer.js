import multer from "multer";
import { extname } from "path";
const storage = multer.diskStorage({
    destination: "upload/images",
    filename: (req, file, cb) => {
        const uniquename = file.fieldname + "_" + Date.now();
        const ext = extname(file.originalname);
        return cb(null, `${uniquename}${ext}`);
    }
});
const upload = multer({ storage });
export default upload;
//# sourceMappingURL=multer.js.map