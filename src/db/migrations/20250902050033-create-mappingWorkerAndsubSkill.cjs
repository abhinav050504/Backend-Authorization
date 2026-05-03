'use strict';

const { allow, expression } = require('joi');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   await queryInterface.createTable("worker_skills",{
    id: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.literal("gen_random_uuid()"),
      allowNull: false,
      primaryKey: true
    },
    worker_id: {
      type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "workers",   // workers table already ban chuki hogi
          key: "id"
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
    },
    sub_skill_id: {
      type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "sub_skills",
          key: "id"
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
    },
    experience_years: {
      type: Sequelize.INTEGER,
        allowNull: true
    },
    proficiency_level: {
      type: Sequelize.ENUM("beginner", "intermediate", "expert"),
      allowNull: true,
      defaultValue: "beginner"
    },
    created_at: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
    },
    updated_at: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
    },
    deleted_at: {
      allowNull: false,
      type: Sequelize.DATE,
    }
   });

   await queryInterface.addIndex("worker_skills", ["worker_id"]);
   await queryInterface.addIndex("worker_skills", ["sub_skill_id"]);
   await queryInterface.addConstraint("worker_skills", {
    fields: ["worker_id", "sub_skill_id"],
    type: "unique",
    name: "unique_worker_subskill"
   })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("worker_skills")
  }
};
