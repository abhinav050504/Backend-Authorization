import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";
import bcrypt from "bcrypt";
import {redis} from "../db/redis.db.js"
import crypto from "crypto";


const SALT_ROUNDS = 10;

// Access-Token

const generateAccessToken = (payload) => {
    try {
        // console.log("ACCESS_TOKEN_SECRET:", process.env.ACCESS_TOKEN_SECRET);
        const accessToken =  jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRES || "15m",
            jwtid: crypto.randomUUID(),
        });
        return accessToken;
    } catch (error) {
        throw new ApiError(500,"Failed to generate access token")
    }
};


// Refresh-Token

const generateRefreshToken = async(payload) => {
    try {
        // console.log("REFRESH_TOKEN_SECRET:", process.env.REFRESH_TOKEN_SECRET);
       // const {jti, ...restPayload} = payload;
        const tokenId = crypto.randomUUID();
        const plainToken =  jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRES || "7d",
            jwtid: tokenId
        });

        // hashing the refresh token
        const hashedToken = await bcrypt.hash(plainToken, SALT_ROUNDS);
        return {plainToken,
            hashedToken,
            tokenId
        }
    } catch (error) {
       // console.error ("Jwt sign error: ", error)
        throw new ApiError(500,"Failed to generate refresh token")
    }
};


// verify access token logics 

const verifyAccessToken = async (token) => {
    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
       
        // this for logout when person logout this will expire its token
        const isBlacklisted = await redis.get(`bl_${decoded.jti}`);
        if(isBlacklisted){
            throw new ApiError(401,"Token has been expired as you logout")
        }

        return decoded;
    } catch (error) {
        throw new ApiError  (401, "Unauthorized: Invalid or expiry token")  
    }
}


// verify refresh token logics

// const verifyRefreshToken = async(token,Worker) =>{
//    try {
//     const decoded =  jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

//     // finding worker with tokenId 
//     const worker = await Worker.findOne({
//         where: {
//             tokenId: decoded.jti
//         }
//     });
//     if(!worker || !worker.refreshToken){
//         throw new ApiError(401, "Invalid refresh token at decoded")
//     }

//     // compare hashed token in db
//     const isValid = await bcrypt.compare(token, worker.refreshToken);
//     if(!isValid){
//         throw new ApiError(401, "Invalid refresh token while using bcrypt")
//     }
//     return decoded;
//    } catch {
//     throw new ApiError(401, "Invalid/Expired refresh token ")
//    }
// };

const verifyRefreshToken = (token) => {
    try {
        return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    } catch {
        throw new ApiError(401, "Invalid/ expired refresh token")
    }
};



export {generateAccessToken,
    generateRefreshToken,
    verifyAccessToken,
    verifyRefreshToken
 };
