import { Worker } from "../models/pgModels/worker.pgModels.js";
import { ApiError } from "../utils/ApiError.js";
import { Op, where } from "sequelize";
import { hashPassword } from "../utils/passwordBcyrpt.utils.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { handleWorkerUploads } from "../utils/handleWorkerUpload.utils.js";

// worker detail from frontend
const pendingWorker = asyncHandler(async(req,res) => {
    const{ fullname,
        phoneNumber,
        email,
        password,
        aadharNumber } = req.body;


// validation that these are required 

    if([fullname,
        phoneNumber,
        email,
        password,
        aadharNumber].some((field) =>
        !field || field?.trim() === "")
    ){
        throw new ApiError(400,"All fields are required")
    }

    // for image

    const files = req.files;
    if(
        !files?.aadhar_front?.[0] ||
        !files?.aadhar_back?.[0] ||
        !files?.profile_image?.[0] 
    ){
        throw new ApiError(400, "All documents are mandatory")
    }

// check for existed user 

     const existedWorker = await Worker.findOne({
        where:{
            [Op.or]: [ 
                {phoneNumber},
                {email},
                {aadharNumber}
            ],
        },
    });

    if(existedWorker) {
        throw new ApiError(409,"Worker with this email or phoneNumber or aadharNumber already exists")
    }




// hashing the password 

    const hashedPassword = await hashPassword(password);

// uplod images

const uploaded = await handleWorkerUploads(req.files, phoneNumber);

// saving the created pending worker in a database
    
    const newWorker = await Worker.create({
        fullname,
        phoneNumber,
        email,
        password: hashedPassword,
        aadharNumber,
        aadhar_front: uploaded.aadhar_front,
        aadhar_back: uploaded.aadhar_back,
        profile_image: uploaded.profile_image,
        status: "pending"
    });

    // respond 
    res.status(201).json({
        success: true,
        message: "Worker submitted for verification",
        workerId: newWorker.id,
    });

});


export { pendingWorker };