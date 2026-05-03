import { UserAuthService } from "../services/userAuth.service.js";
import { ApiError } from "../utils/ApiError.js";
import { phoneValidation, registerSchemaValidation } from "../utils/validationJoi.utils.js";
import logger from "../utils/logger.util.js";
//import { sendOtp,verifyOtp } from "../services/otp.service.js";

//  Send OTP to phone
const sendOtpController = async (req, res, next) => {
    try {
        const { error } = phoneValidation.validate(req.body);
        if (error) throw new ApiError(400, error.details[0].message);

        const { phoneNumber, deviceInfo } = req.body;
        const otp = await UserAuthService.initiatePhoneLogin(phoneNumber, deviceInfo);

        res.status(200).json({
            success: true,
            message: "OTP sent successfully",
            otp //  Only send OTP in dev for testing, remove in production
        });
    } catch (err) {
        logger.error("Error in sendOtpController: %o", err);
        next(err);
    }
};

//  Verify OTP and issue tokens
const verifyOtpController = async (req, res, next) => {
    try {
        const { phoneNumber, otp, deviceInfo } = req.body;

        const result = await UserAuthService.verifyPhoneOtp(phoneNumber, otp, deviceInfo);

        res.status(200).json({
            success: true,
            message: "OTP verified successfully",
            data: result
        });
    } catch (err) {
        logger.error("Error in verifyOtpController: %o", err);
        next(err);
    }
};

//  Register user (after OTP verified)
const registerUserController = async (req, res, next) => {
    try {

        const { error } = registerSchemaValidation.validate(req.body);
        if (error) throw new ApiError(400, error.details[0].message);
        
        const {
            userId,
            fullName,
            email,
            address,
            latitude,
            longitude,
            profile_Image
        } = req.body;

        // const {error: idError} = userIdSchema.validate({userId});
        // if (idError) throw new ApiError(400, error.details[0].message);
        
        
        
        const profileData =  {
            fullName,
            email,
            address,
            latitude,
            longitude,
            profile_Image
         };
        const user = await UserAuthService.completeProfile(userId,profileData);
        // const otp = await UserAuthService.initiatePhoneLogin(phoneNumber, deviceInfo);
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user
        });
    } catch (err) {
        logger.error("Error in registerUserController: %o", err);
        next(err);
    }
};

//  Verify email OTP
const verifyEmailController = async (req, res, next) => {
    try {
        const { email, otp } = req.body;

        const result = await UserAuthService.verifyEmailOtp(email, otp);

        res.status(200).json({
            success: true,
            message: "Email verified successfully",
            data: result
        });
    } catch (err) {
        logger.error("Error in verifyEmailController: %o", err);
        next(err);
    }
};

//  Refresh access token
const refreshTokenController = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) throw new ApiError(400, "Refresh token required");

        const result = await UserAuthService.refreshToken(refreshToken);

        res.status(200).json({
            success: true,
            message: "Token refreshed successfully",
            data: result
        });
    } catch (err) {
        logger.error("Error in refreshTokenController: %o", err);
        next(err);
    }
};

//  Logout
const logoutController = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) throw new ApiError(400, "Refresh token required");

        await UserAuthService.logout(refreshToken);

        res.status(200).json({
            success: true,
            message: "Logged out successfully"
        });
    } catch (err) {
        logger.error("Error in logoutController: %o", err);
        next(err);
    }
};

const getProfileController = async (req, res, next) => {
    try {
        const user = await UserAuthService.getProfile(req.user.id);
        res.status(200).json({ success: true, data: user });
    } catch (err) {
        next(err);
    }
};
export {
    sendOtpController,
    verifyOtpController,
    registerUserController,
    verifyEmailController,
    refreshTokenController,
    logoutController,
    getProfileController
};
