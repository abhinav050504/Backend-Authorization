'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   await queryInterface.createTable("user_sessions", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal("gen_random_uuid()"), // Postgres
        primaryKey: true,
        allowNull: false,
      },
      token_id: {
        type: Sequelize.UUID,
        allowNull: false,
      },
      token: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      device_info: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      ip_address: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      expires_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "users", // FK to users table
          key: "id",
        },
        onDelete: "CASCADE", // delete sessions if user deleted
        onUpdate: "CASCADE",
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });

    await queryInterface.addIndex("user_sessions", ["user_id"]); // fast lookup by user
    await queryInterface.addIndex("user_sessions", ["token_id"], { unique: true }); // ensure no duplicate token_id
    await queryInterface.addIndex("user_sessions", ["expires_at"]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeIndex("user_sessions", ["user_id"]);
    await queryInterface.removeIndex("user_sessions", ["token_id"]);
    await queryInterface.removeIndex("user_sessions", ["expires_at"]);
    await queryInterface.dropTable("user_sessions");
  }
};
