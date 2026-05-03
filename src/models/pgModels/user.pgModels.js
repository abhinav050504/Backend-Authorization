import { DataTypes } from "sequelize";
import { sequelize } from "../../db/sequelize.db.js";

const User = sequelize.define("User", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    
    phoneNumber: {
        type: DataTypes.STRING(10),
        allowNull: false,
        unique: true,
        field: "phone_number",
        validate: { 
            notEmpty: true,
            is: /^[6-9]\d{9}$/
        },
    },
    isPhoneVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    fullName: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
            len: [2,50]
        },
    },
    email: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true,
        validate: {
            isEmail: true,
        },
    },
    isEmailVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    hasProfile: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    profile_Image: {
        type: DataTypes.STRING,
        allowNull: true
    },
    latitude: {
        type: DataTypes.FLOAT,
        allowNull: true
    },
    longitude: {
        type: DataTypes.FLOAT,
        allowNull: true
    },
    address:{
        type: DataTypes.STRING,
        allowNull: true
    },
    // refreshToken: { because creating 1 more for multiple session
    //     type: DataTypes.TEXT,
    //     allowNull: true
    // },
    status: {
        type: DataTypes.ENUM("active", "blocked", "inactive"),
        defaultValue: "active"
    }

},{
    tableName: "user",
    timestamps: true
});

export { User };