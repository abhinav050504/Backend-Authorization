'use strict';

const { query } = require('winston');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable("sub_skills", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal("gen_random_uuid()"),
        allowNull: false,
        primaryKey: true
      },
      skill_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "skills",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      sub_skill_name: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },
      sub_skill_slug : {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      synonyms: {
         type: Sequelize.ARRAY(Sequelize.STRING),
         allowNull: true, 
      },
      is_active: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      deletedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });

// indexes 
    await queryInterface.addConstraint("sub_skills",{
      fields: ["skill_id", "sub_skill_slug"],
      type: "unique",
      name: "unique_skill_subskill_slug"
    });
  
   },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("sub_skills");
  },
};
