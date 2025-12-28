import { Sequelize } from "sequelize";

const { POSTGRES_PWD, POSTGRES_USER, POSTGRES_DB, DB_HOST } = process.env;

export const sequelize = new Sequelize(POSTGRES_DB, POSTGRES_USER, POSTGRES_PWD,{
    host: DB_HOST,
    dialect: 'postgres'
})