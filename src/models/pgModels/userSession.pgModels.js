import { DataTypes } from "sequelize";
import { sequelize } from "../../db/sequelize.db.js";
import { User } from "./user.pgModels.js";

const UserSession = sequelize.define("UserSession", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    tokenId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    token: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    deviceInfo: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    ipAddress: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    expiresAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },

},{
    tableName: "user_sessions",
    timestamps: true
})

// one to many relation of the user to the 3 active session at diff place

User.hasMany(
    UserSession,{
        foreignKey: "userId",
        onDelete: "CASCADE"
    }
);

UserSession.belongsTo(
    User, {
        foreignKey: "userId"
    }
);

export {
    UserSession
}