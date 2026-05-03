import { Skill } from "./skill.pgModels.js";
import { SubSkill } from "./subSkill.pgModels.js";
import { WorkerSkill } from "./mappingWorkerAndsubSkill.pgModels.js";
import { Worker } from "./worker.pgModels.js";

//1. Skill -> SubSkill (One to Many)
Skill.hasMany(SubSkill, { foreignKey: "skillId", as: "subSkills"});
SubSkill.belongsTo(Skill, { foreignKey: "skillId", as : "skill"});

//2. Worker -> SubSkill ( Many to many through WorkerSkill)
Worker.belongsToMany(SubSkill, {
    through: WorkerSkill,
    foreignKey: "workerId",
    otherKey: "subSkillId",
    as: "subSkills"
});

SubSkill.belongsToMany(Worker, {
    through: WorkerSkill,
    foreignKey: "subSkillId",
    otherKey: "workerId",
    as: "workers"
});

export { Skill,
    SubSkill,
    WorkerSkill
};