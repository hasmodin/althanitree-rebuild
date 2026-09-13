import { DataTypes } from "sequelize";
import { sequelize } from "../database/index.js";
import Comment from "./Comment.js";

const Post = sequelize.define("post", {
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
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  content: DataTypes.TEXT,
  shortMsg: {
    type: DataTypes.VIRTUAL,
    get() {
      let ref =
        this.content && this.content.length > 3000
          ? `${this.content.slice(0, 300)}...`
          : this.content;
      return decode(ref.replace(/(<([^>]+)>)/gi, " "));
    },
  },
  status: {
    type: DataTypes.ENUM(["published", "draft"]),
    defaultValue: "draft",
  },
});

Post.hasMany(Comment, {
  foreignKey: "postId",
  onDelete: "cascade",
  hooks: true,
});
Comment.belongsTo(Post, { foreignKey: "postId" });

export default Post;
