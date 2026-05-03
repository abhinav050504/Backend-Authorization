import { pool,connectPostgres } from "./postgre.db.js";
import { redis } from "./redis.db.js";
import connectMongo from "./mongo.db.js";
import { sequelize,connectSequelize } from "./sequelize.db.js";

const connectAllDatabases = async () => {
    await connectPostgres();
    await connectSequelize();
    await connectMongo();
    console.log("All databases are done")
};

export default connectAllDatabases;