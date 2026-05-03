import mongoose from "mongoose";

const connectMongo = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Mongodb connection success");
    } catch (error) {
        console.error("Mongodb connection failed:",error);
        process.exit(1);
    }
}

export default connectMongo;