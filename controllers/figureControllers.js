import Figure from "../models/Figure.js";
import Photo from "../models/Photo.js";
import Post from "../models/Post.js";
import { Op } from "sequelize";

export const showFigure = async (req, res) => {
  //   console.log("---> ROUTE HITS <---");
  //   console.log(req.params.id);
  try {
    let younger = null;
    let older = null;
    let ancestors = null;
    const figure = await Figure.findByPk(
      req.params.id,

      {
        attributes: [
          "id",
          "fid",
          "first_name",
          "second_name",
          "third_name",
          "fourth_name",
          "last_name",
          "full_name",
          "brother_hierchy",
          "dobHijiri",
          "dobEnglish",
          "dead",
          "dodHijiri",
          "dodEnglish",
          "ruler",
          "rulerFrom",
          "rulerTo",
          "heirApparent",
          "rulerFromEnglish",
          "rulerToEnglish",
          "profile",
          "profile_photo",
          "heirFrom",
          "heirTo",
          "heirFromEnglish",
          "heirToEnglish",
        ],

        include: [
          { model: Figure, as: "father" },
          { model: Figure, as: "children", order: [["id", "ASC"]] },
          { model: Photo },
          { model: Post },
        ],
      },
    );

    if (!figure) {
      req.flash("errMsg", "Figure not found.");
      return res.redirect(`/${req.params.id}`);
    }

    if (req.params.id == 1) {
      ancestors = await Figure.findAll({
        where: {
          fid: null,
          id: { [Op.ne]: req.params.id },
        },
        attribute: ["id", "first_name"],
      });
    } else {
      // older
      older = await Figure.findOne({
        where: {
          fid: figure.fid,
          brother_hierchy: { [Op.lt]: figure.brother_hierchy },
        },
        attributes: ["id", "fid", "brother_hierchy"],
        order: [["brother_hierchy", "DESC"]],
      });
    }
    // Younder
    younger = await Figure.findOne({
      where: {
        fid: figure.fid,
        brother_hierchy: { [Op.gt]: figure.brother_hierchy },
      },
      attributes: ["id", "fid", "brother_hierchy"],
      order: [["brother_hierchy", "ASC"]],
    });
    res.render("figures/show", {
      figure,
      ancestors,
      older,
      younger,
      hideFamily: false,
    });
  } catch (error) {
    console.log(error);
    req.flash("errMsg", error.message);
    res.redirect(`/${req.params.id}`);
  }
};
