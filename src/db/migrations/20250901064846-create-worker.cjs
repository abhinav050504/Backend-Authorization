'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("workers",{
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal("uuid_generate_v4()"), // Postgres Extension
        primaryKey: true,
        allowNull: false
      },
      fullname: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      phone_number: {
        type: Sequelize.STRING(10),
        allowNull: false,
        unique: true,
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      availability: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      profile_image: {
        type: Sequelize.STRING,
      },
      aadhar_number: {
        type: Sequelize.STRING(12),
        allowNull: false,
        unique: true
      },
      aadhar_front: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      aadhar_back: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      address: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      verification_stage: {
        type: Sequelize.ENUM("phone","verified","rejected"),
        defaultValue: "phone",
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM("pending","verified","rejected"),
        defaultValue: "pending",
        allowNull: false,
      },
      refresh_token: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      token_Id:{
        type: Sequelize.TEXT,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
      updated_at: {
         type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
      deleted_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      
    });
// Add indexes 
    await queryInterface.addIndex(
      "workers",
      ["phone_number"], {
      unique: true
    });
    await queryInterface.addIndex(
      "workers",
      ["email"], {
      unique: true
    });
    await queryInterface.addIndex(
      "workers",
      ["aadhar_number"], {
      unique: true
    });

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("workers");
  }
};
