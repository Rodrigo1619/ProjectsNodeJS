import { DataTypes } from "sequelize";
import { sequelize } from "../database/database.js";
import {Task} from "./Task.js";

/* definiendo la tabla para la db */
export const Project = sequelize.define('projects', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name:{
        type: DataTypes.STRING

    },
    priority:{
        type: DataTypes.INTEGER
    },
    description:{
        type: DataTypes.STRING
    }
});

/* muchas tareas pertenecen a un proyecto */
Project.hasMany(Task, {
    foreignKey: 'projectId', /* asi se llama la que se creara en Task */
    sourceKey: 'id'  /* el campo al que "apuntara" projectId */
});

Task.belongsTo(Project, {
    foreignKey: 'projectId', /* asi se llama la que se creara en Task */
    targetId: 'id'  /* el campo al que "apuntara" projectId */
});