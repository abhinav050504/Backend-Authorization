import nodemailer from "nodemailer";

const transporterEmail = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS,
    }
});

export { transporterEmail };