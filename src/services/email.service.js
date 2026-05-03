import { transporterEmail } from "../utils/email.util.js";

const sendVerificationEmail  = async (to, otp) =>{
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to,
        subject: "Verify Your Email",
        text: `Your verification code for the Builder is ${otp}`
    };
    return transporterEmail.sendMail(mailOptions);
};

export { sendVerificationEmail };
