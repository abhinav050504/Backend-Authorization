import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials:true,

}))

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({
    extended:true,
    limit: "16kb"
}))
app.use(express.static("public"))
app.use(cookieParser())




//Routes

import workerRouter from "./routes/workerRouter.route.js";
import userRouter from "./routes/userRouter.routes.js"


app.use("/api/v1/pendingWorker",workerRouter)
app.use("/api/v1/loginWorker",workerRouter)
app.use("/api/v1/logOutWorker",workerRouter)

app.use("/api/v1/user", userRouter)







export { app }