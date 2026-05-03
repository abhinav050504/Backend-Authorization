import bcrypt from "bcrypt";
import { ApiError } from "./ApiError.js";

const SALT_ROUNDS =10;

const hashPassword = async (plainPasword) => {
    if(!plainPasword){
        throw new ApiError(400,"Password is required for hashing")

    }
    try {
        return await bcrypt.hash(plainPasword, SALT_ROUNDS);
    } catch (error) {
        throw new ApiError(500, "Failed to hash Password")
    }
};

const comparePassword = async (plainPassword, hashedPassword) => {
    if(!plainPassword || !hashedPassword) {
        throw new ApiError(400, "Password is missing for comparison")
    }
    try {
        return await bcrypt.compare(plainPassword, hashedPassword)
    } catch (error) {
        throw new ApiError(500,"Password comparison failed")
    };
}


export { hashPassword,
    comparePassword
};