import { Worker } from "../models/pgModels/worker.pgModels.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";
import { redis } from "../db/redis.db.js";

const parseDurationToSeconds = (duration) => {
    const num = parseInt(duration);
    if (duration.includes("d")) return num * 86400;
    if (duration.includes("h")) return num * 3600;
    if (duration.includes("m")) return num * 60;
    return num;

}

const logoutWorker = asyncHandler(async (req, res) => {
    // checking for authHeader 
    const authHeader = req.headers.authorization;
    if(!authHeader || typeof authHeader !== "string"){
        throw new ApiError(401, "Authorization header missing  ");
    }

    // checking for match 
    const match = /^Bearer\s+(.+)$/i.exec(authHeader);
    if(!match) {
        throw new ApiError(401, "Invalid authorization format");
    }
    const token = match[1];

    let decoded;
    try {
        decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    } catch  {
        throw new ApiError(401, "Invalid or expired token")
    }

    // BLACKLISTING THE TOKEN BY JTI IN REDIS
    const jti = decoded.jti;
    const ttl = parseDurationToSeconds(process.env.ACCESS_TOKEN_EXPIRES || "1d");
    await redis
    .set(`bl_${jti}`,
        true,
        'EX',
        ttl
    );
    const worker = await Worker.findByPk(decoded.id);
    if(!worker){
        throw new ApiError(404, " Worker not found ");
    }
    worker.refreshToken = null;
    await worker.save();

    res.status(200)
    .json({
        success: true,
        message: "Logout Successfull"
    });

});

export { logoutWorker };