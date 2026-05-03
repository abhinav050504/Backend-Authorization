'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("skills", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal("gen_random_uuid()"),
        allowNull: false,
        primaryKey: true
      },
      skill_name: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      slug : {
        type: Sequelize.STRING(60),
        allowNull: false,
        unique: true
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      is_active: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      created_At: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
      },
      updated_At: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
      },
      deleted_At: {
        allowNull: true,
        type: Sequelize.DATE,
      }
    });

// indexes 
    await queryInterface.addIndex("skills", ["skill_name"]);  // not unique as human readable form varies
    await queryInterface.addIndex("skills", ["slug"], {unique: true});
  
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("skills");
  }
};
