
import Figure from "../models/Figure.js";
import Photo from "../models/Photo.js";
import Post from "../models/Post.js";

export const showFigure = async (req, res) => {
  //   console.log("---> ROUTE HITS <---");
  //   console.log(req.params.id);
  try {
    let younger = null;
    let older = null;
    let ancestors = null;
    const figure = await Figure.findByPk(req.params.id, {attributes: ['id', 'fid', 'first_name', 'second_name', 'third_name', 'fourth_name', 'last_name', 'full_name', 'brother_hierchy', 'dohHijiri', 'dobEnglish', 'dead', 'dodHijiri', 'dodEnglish', 'ruler', 'rulerFrom', 'rulerTo', 'heirApparent', 'rulerFromEnglish', 'rulerToEnglish', 'profile', 'profile_photo', 'heirFrom', 'heirTo', 'heirFromEnglish', 'heirToEnglish']}, {
      include: [
        { model: Figure, as: "father" },
        { model: Figure, as: "children", order: [["id", "ASC"]] },
        { model: Photo },
        { model: Post },
      ],
    });

    if (!figure) {
      req.flash("errMsg", "Figure not found.");
      return res.redirect(`/${req.params.id}`);
    }
    console.log(figure)
    res.render("figures/show", { figure });
  } catch (error) {
    console.log(error);
    req.flash("errMsg", error.message);
    res.redirect(`/${req.params.id}`);
  }
};
