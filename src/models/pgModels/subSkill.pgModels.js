import { DataTypes } from "sequelize";
import { sequelize } from "../../db/sequelize.db";
import slugify from "slugify";
import { Skill } from "./skill.pgModels.js";

const SubSkill = sequelize.define("SubSkill", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    skillId:{
        type: DataTypes.UUID,
        allowNull: false,
        references:{
            model: Skill,
            key: "id",
        },
        onDelete: "CASCADE",
        field: "skill_id"
    },
    subSkillName:{
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        field: "sub_skill_name"
    },
    subSkillSlug:{
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
         field: "sub_skill_slug"
    },
    description:{
        type: DataTypes.TEXT,
        allowNull: true
    },
    synonyms:{ // its for same work search by the different names or in diff manner 
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: true
    },
    isActive:{
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        field: "is_active"
    },
},
{
    tableName: "sub_skills",
    timestamps: true,
    underscored: true,
    indexes: [
        {unique: true,fields: ["skill_id", "sub_skill_slug"]},
        
    ],
    hooks: {
        beforeValidate: (subSkill) => {
            if(subSkill.subSkillName) {
                subSkill.subSkillSlug = slugify(subSkill.subSkillName, {
                    lower: true,
                    strict: true,
                });
            }
        },
    },
});

export {
    SubSkill
}