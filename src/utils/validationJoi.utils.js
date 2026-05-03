import Joi from "joi";

const phoneValidation = Joi.object({
    phoneNumber: Joi.string().pattern(/^[0-9]{10}$/).required(),
    deviceInfo: Joi.string().optional()  // abhi string use krrha hu aage object aur device ki saari infromation krlunga add
});

const registerSchemaValidation = Joi.object({
    userId: Joi.string().uuid().required(),
    fullName: Joi.string().min(3).max(50).required(),
    email:Joi.string().email().required(),
    profile_Image: Joi.string().uri().optional(),
    address: Joi.string().required(),
    latitude: Joi.number().required(),
    longitude: Joi.number().required(),
});

const profileUpdateSchemaValidation = Joi.object({
    fullName: Joi.string().min(3).max(50).required(),
    email: Joi.string().email().required(),
    profile_Image: Joi.string().uri().optional(),
    address: Joi.string().required(),
    latitude: Joi.number().required(),
    longitude: Joi.number().required(),
});


export {
    phoneValidation,
    registerSchemaValidation,
    profileUpdateSchemaValidation
}