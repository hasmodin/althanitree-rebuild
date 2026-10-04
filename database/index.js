import "dotenv/config.js";
import { Sequelize } from "sequelize";

// Create instance outside so it can be exported and imported into models
export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USERNAME,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_TYPE,
    logging: process.env.NODE_ENV === 'dev' ? console.log : false,
  }
);

export const connectionDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully!");
  } catch (error) {
    console.error("Unable to connect to the database:", error.message);
  }
};