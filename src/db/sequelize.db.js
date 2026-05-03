import dotenv from "dotenv";
dotenv.config({ path: "./.env" });


import { Sequelize } from "sequelize";

const sequelize = new Sequelize(process.env.SUPABASE_URI, {
    dialect: 'postgres',
    logging: false,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    }
});

const connectSequelize = async () => {
    try {
        await sequelize.authenticate();
        console.log("Sequelize connected to PostgreSQL")

        if(process.env.NODE_ENV === 'development'){
            await sequelize.sync ({alter: true});
            console.log("Sequelize sync in development mode ");
        }
    } catch (error) {
        console.error("Sequelize connection failed")
    }
};

export { sequelize, connectSequelize };