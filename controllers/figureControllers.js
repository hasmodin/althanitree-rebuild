
import Figure from "../models/Figure.js";
import Photo from "../models/Photo.js";
import Post from "../models/Post.js";
import { Op } from "sequelize";


export const getNewForm = async(req, res) => {
  try {
    const figures = await  Figure.findAll({
      attributes: ['id','full_name','profile_photo']
    })
     res.render("figures/new", {figures});
  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/admin/figures")
  }
 
};

export const getFigures = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = 30;
    const offset = (page - 1) * limit;

    const { count, rows: figures } = await Figure.findAndCountAll({
      limit,
      offset,
      attributes: ["id", "profile_photo", "full_name"],
    });
    const totalPages = Math.ceil(count / limit);
    const hasMore = page < totalPages;
    res.render("figures/index", {
      figures,
      currentPage: page,
      hasMore,
    });
  } catch (error) {
    console.log(error);
    req.flash("errMsg", error.message);
    res.redirect("/admin/figures");
  }
};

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
        include: [
          //{ model: Figure, as: "father" },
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
      // ancestors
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
    // Younger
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

export const getEditForm = async (req, res) => {
  console.log("--->HITS ROUTE<---");
  try {
    const figure = await Figure.findByPk(req.params.id);
    if (!figure) {
      req.flash("errMsg", "Figure not found.");
      return res.redirect("/admin/figures");
    }
    // const formattedFigure = {
    //   ...figure.toJSON(),
    //   dobEnglishFormatted: figure.dobEnglish ? moment(figure.dobEnglish).format('YYYY-MM-DD') : '',
    //   dobHijiriFormatted: figure.dobHijiri ? moment(figure.dobHijiri.format).format('iYYYY-iMM-iDD') : (figure.dobHijiri || '')
    // }
    console.log(figure)
    res.render("figures/edit", { figure });
  } catch (error) {
    console.log(error);
    req.flash("errMsg", error.message);
    res.redirect("/admin/figures");
  }
};

export const createFigure = async (req, res) => {
  try {
    console.log(req.body);
    return res.redirect("/admin/figures/new");
  } catch (error) {
    console.log(error);
    res.redirect("/admin/figures/new");
  }
};

export const searchFigure = async (req, res) => {
  try {
    const name = req.query.search;
    const figures = await Figure.findAll({
      where: {
        full_name: name,
      },
      attributes: ["id", "profile_photo", "full_name"],
    });
    res.render("figures/index", { figures, hasMore: "", currentPage: 1 });
  } catch (error) {
    // console.log(error);
    res.redirect("/admin/figures");
  }
};
