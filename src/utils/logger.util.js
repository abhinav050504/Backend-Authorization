import { createLogger,
    transports,
    format
 } from "winston";

 const logger =  createLogger ({
    level: "info",
    format: format.combine(
        format.timestamp({
            format: "YYYY-MM-DD HH:mm:ss"
        }),
        format.errors({
            stack: true
        }),
        format.splat(),
        format.json()
    ),
    transports: [
        // develpoment phase logs
        new transports.Console({
            level: "debug"
        }),
        //error logs
        new transports.File({
            filename: "logs/error.log",
            level: "error"
        // All logs
        }),
         new transports.File({
            filename: "logs/combined.log"
        }),

    ],
 });

 export default logger;