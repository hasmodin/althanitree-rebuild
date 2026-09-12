import { DataTypes } from "sequelize";
import { sequelize } from "../database/index.js";
import { deleteFromGoogle } from "../helper/helper.js";
import Figure from "./Figure.js";

const Photo = sequelize.define(
  "photo",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    fid: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gsName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    album: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    mimetype: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    size: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    hooks: {
      beforeDestroy: (photo, options) => {
        return deleteFromGoogle(photo.gsName);
      },
    },
  },
);

// Figure.hasMany(Photo, { foreignKey: "fid" });
// Photo.belongsTo(Figure, { foreignKey: "fid" });

export default Photo;
