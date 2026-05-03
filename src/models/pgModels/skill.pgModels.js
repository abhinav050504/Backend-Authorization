import { DataTypes } from "sequelize";
import { sequelize } from "../../db/sequelize.db.js";
import  slugify  from "slugify";

const Skill = sequelize.define("Skill", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    skillName: {
        type: DataTypes.STRING(50),
        allowNull: false,
        field: "skill_name",
        validate: {
            notEmpty: true,
            len: [2, 50],
        }
    },
    slug: {  // skil = "Electrician " slig = "electrician"
        type: DataTypes.STRING(60),
        allowNull: false,
        unique: true
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        field: "is_active"
    },
},
{
    tableName: "skills",
    timestamps: true,
    underscored: true,
    paranoid: true,
    indexes: [
        { unique: true, fields: ["slug"]},
        {fields: ["skill_name"]},
    ],
    hooks: {
        beforeValidation: (skill) => {
            if (skill.skillName && !skill.slug) {
                skill.slug = slugify(skill.skillName, {
                    lower: true,
                    strict: true,
                });
            }
        },
    },
}
);

export {
    Skill
}