//import dotenv from "dotenv";
require("dotenv").config();

module.exports =  {
    development: {
        url: process.env.SUPABASE_URI,
        dialect: "postgres",
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false,
            },
        },
    },
    
    production:{
        url: process.env.SUPABASE_URI,
        dialect: "postgres",
        logging:false,
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false,
            },
        },
    }
    
};