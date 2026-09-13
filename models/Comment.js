import { DataTypes } from "sequelize";
import { sequelize } from "../database/index.js";

const Comment = sequelize.define("comment", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  postId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  photoId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: true,
  },
  authorId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
  },
  comment: DataTypes.TEXT,
  status: {
    type: DataTypes.ENUM(["new", "approved", "read"]),
    defaultValue: "new",
  },
});

export default Comment;
