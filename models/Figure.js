import { DataTypes } from "sequelize";
import { sequelize } from "../database/index.js";
import Photo from "./Photo.js";
import Post from "./Post.js";
import Message from "./Message.js";
import User from "./User.js";
import i18next from "../config/i18n.js"


const sanitizeDate = (date) => {
  if(date === undefined || date === null) return null;
if(typeof date === "string"){
  return date.trim() === "" ? null : date.trim()
}
  return date;
};

const Figure = sequelize.define(
  "figure",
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
    first_name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    second_name: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    third_name: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    fourth_name: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    last_name: {
      type: DataTypes.STRING(50),
      defaultValue: "آل ثاني",
    },
    full_name: {
      type: DataTypes.STRING(),
      allowNull: true,
    },
    member_group: DataTypes.STRING(50),
    brother_hierchy: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    mother_name: DataTypes.STRING(50),
    dobHijiri: {
      type: DataTypes.DATE,
      allowNull: true,
      get() {
        return (
          this.getDataValue("dobHijiri") &&
          new Date(this.getDataValue("dobHijiri"))
        );
      },
    },
    dobEnglish: {
      type: DataTypes.DATE,
      get() {
        return (
          this.getDataValue("dobEnglish") &&
          new Date(this.getDataValue("dobEnglish"))
        );
      },
    },
    birth_date_confirm: DataTypes.INTEGER,
    dead: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    dodHijiri: {
      type: DataTypes.DATE,
      allowNull: true,
      get() {
        return (
          this.getDataValue("dodHijiri") &&
          new Date(this.getDataValue("dodHijiri"))
        );
      },
    },
    dodEnglish: {
      type: DataTypes.DATE,
      get() {
        return (
          this.getDataValue("dodEnglish") &&
          new Date(this.getDataValue("dodEnglish"))
        );
      },
    },
    death_date_confirm: DataTypes.INTEGER,
    death_cause: DataTypes.STRING,
    ruler: DataTypes.STRING,
    rulerFrom: {
      type: DataTypes.DATE,
      get() {
        return (
          this.getDataValue("rulerFrom") &&
          new Date(this.getDataValue("rulerFrom"))
        );
      },
    },
    rulerTo: {
      type: DataTypes.DATE,
      get() {
        return (
          this.getDataValue("rulerTo") && new Date(this.getDataValue("rulerTo"))
        );
      },
    },
    rulerToEnglish: {
      type: DataTypes.DATE,
      allowNull: true,
      get() {
        return (
          this.getDataValue("rulerToEnglish") &&
          new Date(this.getDataValue("rulerToEnglish"))
        );
      },
    },
    rulerFromEnglish: {
      type: DataTypes.DATE,
      get() {
        return (
          this.getDataValue("rulerFromEnglish") &&
          new Date(this.getDataValue("rulerFromEnglish"))
        );
      },
    },
    heirApparent: DataTypes.INTEGER,
    heirFrom: {
      type: DataTypes.DATE,
      get() {
        return (
          this.getDataValue("heirFrom") &&
          new Date(this.getDataValue("heirFrom"))
        );
      },
    },
    heirTo: {
      type: DataTypes.DATE,
      get() {
        return (
          this.getDataValue("heirTo") && new Date(this.getDataValue("heirTo"))
        );
      },
    },
    heirToEnglish: {
      type: DataTypes.DATE,
      get() {
        return (
          this.getDataValue("heirToEnglish") &&
          new Date(this.getDataValue("heirToEnglish"))
        );
      },
    },
    heirFromEnglish: {
      type: DataTypes.DATE,
      get() {
        return (
          this.getDataValue("heirFromEnglish") &&
          new Date(this.getDataValue("heirFromEnglish"))
        );
      },
    },
    profession: {
      type: DataTypes.STRING,
    },
    profile: DataTypes.TEXT,
    profile_photo: {
      type: DataTypes.STRING,
      defaultValue: process.env.DEFAULT_PHOTO,
    },
    comments: DataTypes.TEXT,
    useCustomProfile: DataTypes.INTEGER,
    enabled: DataTypes.INTEGER,
    shortDsc: {
      type: DataTypes.VIRTUAL,
      get() {
        return this.profile && this.profile.length > 100
          ? `${this.profile.slice(0, 100)}...`
          : this.profile;
      },
    },
    significantDate: {
      type: DataTypes.VIRTUAL,
      get() {
        let significantDate = null;
        if (this.ruler) {
          if (this.rulerFrom) {
            significantDate = `${this.rulerFrom.getFullYear()}`;
          }
          if (this.rulerTo) {
            significantDate += ` - ${this.rulerTo.getFullYear()}`;
          }
        } else if (this.heirApparent) {
          if (this.heirFrom) {
            significantDate = this.heirFrom.getFullYear();
          }
          if (this.heirTo) {
            significantDate = ` - ${this.heirTo.getFullYear()}`;
          }
        }
        return significantDate;
      },
    },
    dobDisplayDate: {
      type: DataTypes.VIRTUAL,
      get() {
        let ref = "";
        if (this.dobHijiri) {
          ref = `${this.dobHijiri.getFullYear().toString()}`;
        }
        if (this.dobEnglish) {
          ref += ` - ${this.dobEnglish.getFullYear().toString()}`;
        }
        return ref;
      },
    },
    dodDisplayDate:{
        type: DataTypes.VIRTUAL,
        get() {
            let ref = '';
            if(this.dodHijiri){
                ref = `${this.dodHijiri.getFullYear().toString()}`;
            }
            if(this.dodEnglish){
                ref += ` - ${this.dodEnglish.getFullYear().toString()}`;
            }
            return ref;
        }
    },
  },
  {
    timestamps: true,
    hooks: {
      beforeValidate: (figure) => {
          const dateFields = [
          "dobHijiri",
          "dobEnglish",
          "dodHijiri",
          "dodEnglish",
          "rulerFrom",
          "rulerTo",
          "rulerToEnglish",
          "rulerFromEnglish",
          "heirFrom",
          "heirTo",
          "heirToEnglish",
          "heirFromEnglish",
          ];
          dateFields.forEach((field) => {
            const currentValue = figure.getDataValue(field)
           if(currentValue !== undefined){
            figure.setDataValue(field, sanitizeDate(currentValue))
           }
          });
      },
      beforeSave: (figure, options) => {
        try {
          return (figure.full_name = setFullName(figure));
        } catch (error) {
          console.log(error);
        }
      },
    },
  },
);

Figure.belongsTo(Figure, { as: "father", foreignKey: "fid" });
Figure.hasOne(User, { foreignKey: "fid", onDelete: "cascade", hooks: true });

Figure.hasMany(Figure, { as: "children", foreignKey: "fid" });
Figure.hasMany(Photo, { foreignKey: "fid", onDelete: "cascade", hooks: true });
Figure.hasMany(Post, { foreignKey: "fid", onDelete: "cascade", hooks: true });
Figure.hasMany(Message, {
  foreignKey: "fid",
  onDelete: "cascade",
  hooks: true,
});

Photo.belongsTo(Figure, { foreignKey: "fid" });
Post.belongsTo(Figure, { foreignKey: "fid" });
Message.belongsTo(Figure, { foreignKey: "fid" });

export default Figure;

const setFullName = (figure) => {
  let fullname = "";

  if (!figure.first_name || figure.first_name.trim() == "") return null;
  const t = i18next.t.bind(i18next);

  fullname = `${t("sheikh")} ${figure.first_name}`;
  fullname +=
    figure.second_name && typeof figure.second_name != "undefined"
      ? ` ${t("bin")} ${figure.second_name}`
      : "";
  fullname +=
    figure.third_name && typeof figure.third_name != "undefined"
      ? ` ${t("bin")} ${figure.third_name}`
      : "";
  fullname +=
    figure.fourth_name && typeof figure.fourth_name != "undefined"
      ? ` ${t("bin")} ${figure.fourth_name}`
      : "";
  fullname +=
    figure.last_name && typeof figure.last_name != "undefined"
      ? ` ${figure.last_name}`
      : "";

  return fullname.trim();
};
