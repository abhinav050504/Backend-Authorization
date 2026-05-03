import { DataTypes } from "sequelize";
import { sequelize } from "../../db/sequelize.db.js";
import { Worker } from "./worker.pgModels.js";
//import { Skill } from "./skill.matching.js";
// later using it for the aggregation, analytics 
import { SubSkill } from "./subSkill.pgModels.js";

const WorkerSkill = sequelize.define("WorkerSkill", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    workerId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Worker,
            key: "id",
        },
        onDelete: "CASCADE",
    },
    subSkillId: {
        type: DataTypes.UUID,
        allowNull: false,
        references:{
            model: SubSkill,
            key: "id",
        },
        onDelete: "CASCADE"
    },
    experience_years: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    proficiency: {
        type: DataTypes.ENUM("beginner", "intermediate", "expert"),
        allowNull: false,
        defaultValue: "beginner",
    },
}, 
   { 
    tableName: "worker_skills",
    timestamps: true,
    indexes: [
        { fields: ["workerId"]},
        { fields: ["subSkillId"]},
        { unique: true, fields: ["workerId", "subSkillId"]},

    ],
});

export { WorkerSkill }