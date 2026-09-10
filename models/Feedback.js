import { DataTypes } from "sequelize";
import { sequelize } from "../database/index.js";


const Feedback = sequelize.define(
  "feedback",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    country: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM(["new", "approved", "done"]),
      defaultValue: "new",
    },
    ip: {
      type: DataTypes.STRING,
    },
  },
  { timestamps: true },
);

export default Feedback;
