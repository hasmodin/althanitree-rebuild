import Figure from "../models/Figure.js";
import Photo from "../models/Photo.js";
import Post from "../models/Post.js";

export const showFigure = async (req, res) => {
  //   console.log("---> ROUTE HITS <---");
  //   console.log(req.params.id);
  try {
    const figure = await Figure.findByPk(req.params.id, {
      include: [
        { model: Figure, as: "father" },
        { model: Figure, as: "children", order: [["id", "ASC"]] },
        { model: Photo },
        { model: Post },
      ],
    });
    console.log(figure);
    if (!figure) {
      req.flash("errMsg", "Figure not found.");
      return res.redirect(`/$(req.params.id)`);
    }
    res.render("index", { figure });
  } catch (error) {
    console.log(error);
    req.flash("errMsg", error.message);
    res.redirect(`/$(req.params.id)`);
  }
};
