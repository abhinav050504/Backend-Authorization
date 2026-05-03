import { Worker } from "../models/pgModels/worker.pgModels.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { comparePassword } from "../utils/passwordBcyrpt.utils.js";
import {
    generateAccessToken,
    generateRefreshToken
} from "../utils/tokens.utils.js";
import { Op } from "sequelize";
import { v4 as uuidv4 } from "uuid";


const loginWorker = asyncHandler(async(req, res) => {
    const {identifier, password } = req.body;

    // check the field is not blank
    if(!identifier || !password
        || identifier.trim() === "" || password.trim() === ""){
            throw new ApiError(400, " Identifier such as email phone aadhar and password are required")
        } 

// check database as they exists or Find workers

const worker = await Worker.findOne({
    where: {
        [Op.or]: [
            {email: identifier },
            {phoneNumber: identifier },
            {aadharNumber: identifier },
        ],
    },
});
if (!worker){
    throw new ApiError (404, "Worker not found")
}

// check that  status of worker
if(worker.verification_stage !== "verified" ||
    worker.status !== "verified"
){
    throw new ApiError(403, "Your account is not verified yet")
}

// password verification 

const isMatch = await comparePassword(password, worker.password);

if(!isMatch){
    throw new ApiError(401, "Invalid credentials");
}

const payload = {
    id: worker.id,
    role: "worker",
    status: worker.status,
   // jti: uuidv4(),
};
console.log("Payload for refresh token: ", payload);
console.log("REFRESH_TOKEN-secret:",process.env.REFRESH_TOKEN_SECRET)
const accessToken = generateAccessToken(payload);
const { plainToken: refreshToken, hashedToken, tokenId } = await generateRefreshToken(payload);

try {
    worker.refreshToken = hashedToken;
    worker.tokenId = tokenId;
    await worker.save();
} catch (error) {
    console.error("Sequelize save error: ",error)
    throw new ApiError(402, "saving the refresh token of worker gives error")
}

res.status(200).json({
    success: true,
    message: "Login Successfull",
    accessToken,
    refreshToken,
    workerId: worker.id
});
});

export { loginWorker };