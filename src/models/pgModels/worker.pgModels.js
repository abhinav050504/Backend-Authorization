import { DataTypes, } from "sequelize";
import { sequelize } from "../../db/sequelize.db.js";


const Worker = sequelize.define("Worker",{
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    fullname: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [2, 50]
        },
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
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    availability: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    profile_image: {
        type: DataTypes.STRING,
        field: "profile_image"
    },
    aadharNumber: {
        type: DataTypes.STRING(12),
        allowNull: false,
        unique: true,
        field: "aadhar_number",
        validate: {
            notEmpty: true,
            is: /^\d{12}$/
        },
    },
    aadhar_front: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "aadhar_front",
        validate: {
            notEmpty: true
        },
    },
     aadhar_back: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "aadhar_back",
        validate: {
            notEmpty: true
        },
    },
    address: {
        type: DataTypes.STRING,
        allowNull: true
    },
    verification_stage: {
        type: DataTypes.ENUM("phone", "verified", "rejected"),
        defaultValue: "phone",
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM("pending", "verified", "rejected"),
        defaultValue:"pending",
        allowNull: false
    },
   
    refreshToken: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: "refresh_token",
    },
    tokenId: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: "token_id",
    }
},
    {
        tableName: 'workers',
        timestamps: true,
        paranoid: true,
        underscored: true,
        indexes: [
            { unique: true, fields: ["phone_number"]},
            { unique: true, fields: ["email"]},
            { unique: true, fields: ["aadhar_number"]}
        ],
    });




    export { Worker };