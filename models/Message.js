import { DataTypes } from "sequelize";
import { sequelize } from "../database/index.js";
import { deleteFromGoogle } from "../helper/helper.js";

const Message =  sequelize.define(
  "message",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    fid: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    mobile: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    file: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: null,
    },
    status: {
      type: DataTypes.ENUM(["new", "done"]),
      defaultValue: "new",
    },
    ip: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    mac: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    hooks: {
      beforeDestroy: async (message) => {
        if (message.file) {
          try {
            await deleteFromGoogle(
              message.file.slice(
                message.file.indexOf(process.env.MESSAGES_FOLDER),
              ),
            );
          } catch (error) {
            console.log(error);
          }
        }
      },
    },
  },
);

export default Message;
