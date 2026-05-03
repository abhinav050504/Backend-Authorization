import { uploadToCloudinary } from "./tempCloudinary.utils.js";

const handleWorkerUploads = async (files, phoneNumber) => {
    const[aadharFrontUrl,
        aadharBackUrl,
        profileImageUrl] = await Promise.all([
            uploadToCloudinary(files.aadhar_front[0].buffer, "workers/aadhar",`${phoneNumber}_front`),
            uploadToCloudinary(files.aadhar_back[0].buffer, "workers/aadhar",`${phoneNumber}_back`),
            uploadToCloudinary(files.profile_image[0].buffer, "workers/profile",`${phoneNumber}_profile`),
        ]);

        return {
            aadhar_front: aadharFrontUrl,
            aadhar_back: aadharBackUrl,
            profile_image: profileImageUrl,
        };
};

export { handleWorkerUploads };