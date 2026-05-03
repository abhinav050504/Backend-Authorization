import { redis } from "../db/redis.db.js";
import { generateOtp } from "../utils/otp.utils.js";

const OTP_EXPIRY = 300;

const sendOtp = async (identifier, type) => {
    const otp = generateOtp();
    await redis.setex(`otp.${type}.${identifier}`,
        OTP_EXPIRY,
        otp
    );

    // sms gateway logics here 

    return otp;
};

const verifyOtp = async (identifier, otp, type) => {
    const stored = await redis.get(`otp.${type}.${identifier}`);
    return stored && stored === otp;
};

export { sendOtp,
    verifyOtp
}