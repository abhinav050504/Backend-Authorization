import { User } from "../models/pgModels/user.pgModels.js";
import { UserSession } from "../models/pgModels/userSession.pgModels.js";
import {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken
} from "../utils/tokens.utils.js";
import { ApiError } from "../utils/ApiError.js";
import logger from "../utils/logger.util.js";
import {
    phoneValidation,
    profileUpdateSchemaValidation,
    registerSchemaValidation
} from "../utils/validationJoi.utils.js";
import { sendOtp, verifyOtp } from "./otp.service.js";
import bcrypt from "bcrypt";
import { sendVerificationEmail } from "./email.service.js"

class UserAuthService {

// Verfication of phone and login
    static async initiatePhoneLogin(
        phoneNumber,
        deviceInfo,
        ipAddress) {
            const { error } = phoneValidation.validate({phoneNumber});
            if(error){
                throw new ApiError(400, error.details[0].message);
            }
            let user = await User.findOne({
                where: {
                    phoneNumber
                }
            });

            if(!user){
                user = await User.create({
                    phoneNumber,
                    isPhoneVerified: false,
                    isEmailVerified: false,
                    hasProfile: false
                });
                logger.info(`New User created with phone ${phoneNumber}`);

                const otp = await sendOtp(phoneNumber, "phone");
                logger.info(`OTP sent to ${phoneNumber}: ${otp}`);

                return { user,
                    isNew: !user.hasProfile,
                    otpSent: !user.hasProfile,
                    message: " OTP sent to phone ",
                    otp
                };
            }
    }

// Verify phone otp 
    static async verifyPhoneOtp(phoneNumber, otp){
        const isValidOtp = await verifyOtp(phoneNumber, otp, "phone");
        if(!isValidOtp){
            throw new ApiError(400, "Invalid phone otp");
        }

        const user = await User.findOne({
            where: {
                phoneNumber
            }
        });
        if(!user){
            throw new ApiError(404, "User not found")
        };

        if(!user.isPhoneVerified) {
            user.isPhoneVerified = true;
            await user.save();
        }

        if(user.hasProfile && user.isEmailVerified) {
            return this._issueTokens(user)
        }
        return { user, isProfileComplete: false}
    }
// Step 2 => Completing Profile 
    
    static async completeProfile(userId, data) {
        const { error } = profileUpdateSchemaValidation.validate(data);
        if(error){
            throw new ApiError(400, error.details[0].message);
        }
        const user = await User.findByPk(userId);
        if(!user){
            throw new ApiError(404, "User Not Found in a completeProfile")
        }

        const allowedFields = [
            "fullName",
            "email",
            "profile_Image",
            "latitude",
            "longitude",
            "address"
        ];
        for (const field of allowedFields){
            if(data[field] !== undefined) {
                user[field] = data[field];
            }
        }
        user.hasProfile = true;
        await user.save();

        const emailOtp = await sendOtp(user.email, "email");
        await sendVerificationEmail(user.email, emailOtp);


        logger.info(`Email otp sent to ${user.email}`);
        return {user,
            emailOtpSent: true,
            otp: emailOtp
            };
    }

    static async verifyEmailOtp(email, otp, deviceInfo, ipAddress){
        const user = await User.findOne({
            where: {
                email
            }
        });
        if(!user){
            throw new ApiError(404, "User not found")
        }
        const isValidOtp = await verifyOtp(user.email, otp, "email");
        if(!isValidOtp){
            throw new ApiError(400, "Invalid email otp")
        }
        user.isEmailVerified = true;
        await user.save();

        return this._issueTokens(user, deviceInfo, ipAddress);
    }
// Issue tooken and save session 

    static async _issueTokens(user, deviceInfo = null, ipAddress = null) {
        const payload = {
            id:user.id,
            phoneNumber: user.phoneNumber
        };
        const accessToken = generateAccessToken(payload);
        const{ plainToken: refreshToken,
            hashedToken, tokenId} = await generateRefreshToken(payload);
        
            await this.saveUserSession(
                user.id,
                tokenId,
                hashedToken,
                deviceInfo,
                ipAddress
            )
            logger.info(`Tokens issued for user ${user.id}`)
            return { user,accessToken, refreshToken};
        
    }
// Session management
static async saveUserSession(userId,
        tokenId, hashedToken, deviceInfo, ipAddress) {
            const sessions = await UserSession.findAll({
                where: { userId },
                order: [["createdAt", "ASC"]] // OLDEST SESSION FIRST
            });

            // delete session more than 3 
            if(sessions.length >= 3) {
                await sessions[0].destroy();
            }

       // const hashed = await bcrypt.hash(refreshToken, 10);
        await UserSession.create({
            userId,
            tokenId,
            token: hashedToken,
            deviceInfo,
            ipAddress,
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000 ) // 30 date expiry
           
        });
        }
// Step 3 => Logout (delete session)

    static async logout(userId, refreshToken) {
       const sessions = await UserSession.findAll({
        where: {
            userId
        }
       });
       for (let s of sessions) {
        const match =  await bcrypt.compare(refreshToken, s.token);
        if(match){
            await s.destroy();
            logger.info(`User ${userId} logged out from the session`)
            return true;
        }
       }

    throw new ApiError(403, " Refresh token not found in a logout logic or for a logout")   
       
    }

// Step 4 => Refresh token 
    static async refreshToken(userId, refreshToken, deviceInfo, ipAddress) {
        const user = await User.findByPk(userId);
        if(!user){
            throw new ApiError(404, "User not found in a logout section")
        }
        const decoded = verifyRefreshToken(refreshToken);

        // Finding session
        const sessions = await UserSession.findAll({
            where: {
                userId
            }
        });
        const valid = await Promise.all(
            sessions.map(s => bcrypt.compare(refreshToken,s.token))
        );
        if(!valid.includes(true)){
            throw new ApiError(403, "Invalid refresh token at finding session")
        }
        
        return this._issueTokens(user, deviceInfo, ipAddress);
        
    }
    
}

export { UserAuthService }