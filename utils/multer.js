import multer from 'multer';
function fileUpload(){

    const storage = multer.diskStorage({});
    
    function fileFilter (req, file, cb) {
        if(file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
            cb(null, true)
        }else {
            cb("invalid format", false)
        }

    }

    const upload = multer({fileFilter:fileFilter, storage: storage });

    return upload;
}

export default fileUpload;