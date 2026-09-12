import { DataTypes } from "sequelize";
import { sequelize } from "../database/index.js";

const Post = sequelize.define("post", {
  fid: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

export default Post;
