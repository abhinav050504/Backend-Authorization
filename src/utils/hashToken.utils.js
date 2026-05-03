import bcrypt from "bcrypt";
import { ApiError } from "./ApiError";

const SALT_ROUNDS = 10;

const hashString = async (value) => {
    if(!value){
        throw new ApiError(400,"Value is required for hashing")
    }
    try {
        return await bcrypt.hash(value,SALT_ROUNDS)
    } catch (error) {
        throw new ApiError(500,"Failed to hash value ")
    }
};

const compareString = async (value, hashedValue) =>{
    if(!value || !hashedValue){
        throw new ApiError(400,"Value or hashedValue missing for comparsion");
    }
    try {
        return await bcrypt.compare(value, hashedValue);
    } catch (error) {
        throw new ApiError(500, "Hash comparison failed");
    }
}


export {
    hashString,
    compareString
};