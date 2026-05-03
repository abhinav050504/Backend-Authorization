import {sequelize} from "./sequelize.db.js";
import {Worker} from "../models/pgModels/worker.pgModels.js"; 

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection ok")

    // await sequelize.sync({ alter: true });
    // console.log(" All tables synced successfully!");
    // process.exit(0); 
  } catch (error) {
    console.error(" Error syncing tables:", error);
    process.exit(1);
  }
})();
