import { Pool } from "pg";
import { DB_NAME } from "../constant.js";

const pool = new Pool({
    connectionString: process.env.SUPABASE_URI,
    ssl: {
        rejectUnauthorized: false,
    },
});

const connectPostgres = async () => {
    try {
        const client = await pool.connect();
        console.log(' Supabase is connected')
        //client.release();
    } catch (error) {
        console.error('Supabase connection failed: ',error)
        process.exit(1)
    }
};


export { pool, connectPostgres };