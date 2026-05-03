import dotenv from "dotenv";
import connectAllDatabases from "./db/index.db.js";
import { app } from './app.js';



dotenv.config({
    path: './.env'
})

connectAllDatabases()
.then(() => {
    app.listen(process.env.PORT || 6000, () => {
        console.log(` Server is running at port: !!!
            ${process.env.PORT}`);
    })
})
.catch((err) => {
    console.log("All databases connection failed !!! ", err);
    
})