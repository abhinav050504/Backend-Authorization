import multer from "multer";

const storage = multer.memoryStorage();

const upload = multer({storage,
    limits: {
        fileSize: 2*1024*1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        }else {
            cb (new Error ("only image files are allowed"))
        }
    }
});

const workerDocsUpload = upload.fields([
  { name: "aadhar_front", maxCount: 1 },
  { name: "aadhar_back", maxCount: 1 },
  { name: "profile_image", maxCount: 1 }, // <-- must match controller!
]);

export { workerDocsUpload as upload };