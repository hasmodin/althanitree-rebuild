import { DataTypes } from "sequelize";
import { sequelize } from "../database/index.js";
import bcrypt from "bcrypt";
import Figure from "./Figure.js";

const User = sequelize.define(
  "user",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    usr: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: "Email already registered"
      },
      isEmpty:{
        msg: "Email address can't be empty."
      },
      isEmail: {
        msg: "Please provide a valid email address."
      },
      isEmailRegex(value) {
          const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          if (!emailRegex.test(value)) {
            throw new Error("Email must have a valid domain extension (e.g., user@domain.com).");
          }
        },
      
    },
    pwd: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Password is required."
        },
        notEmpty: {
          msg: "Password can't be empty."
        }
      }
    },
    fid: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    rid: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    type: {
      type: DataTypes.ENUM(["admin", "normal"]),
      defaultValue: "normal",
    },
    status: {
      type: DataTypes.ENUM(["active", "disabled"]),
      defaultValue: "active",
    },
  },
  {
    timestamps: true,

    hooks: {
      beforeSave: async (user, options) => {
        // Only hash if password field was modified/created
        if (user.changed("pwd")) {
            const saltRounds = parseInt(process.env.SALT) || 10;
          user.pwd = await bcrypt.hash(user.pwd, saltRounds);
        }
      },
      // beforeDestroy: async (user, options) => {
      //   console.log("STATUS: ", user.status);
      //   if (user.status === "active") {
      //     throw new Error("Can't delete active user");
      //   }
      //   const reg = await user.getRegister();
      //   if (reg) {
      //     reg.status = "disabled";
      //     await reg.save();
      //   }
      // },
    },
  },
);



export default User;

