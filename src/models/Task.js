import { DataTypes } from "sequelize";
import { sequelize } from "../database/database.js";

/* definiendo la tabla para la db */
export const Task = sequelize.define('tasks',{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name:{
        type: DataTypes.STRING
    },
    done:{
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, { timestamps: false } /* no crea el createdAt y updatedAt */
)