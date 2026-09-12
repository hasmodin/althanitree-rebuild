import Figure from "../models/Figure.js";

export const showFigure = async (req, res) => {
  //   console.log("---> ROUTE HITS <---");
  //   console.log(req.params.id);
  try {
    const figure = await Figure.findByPk(req.params.id);
    // console.log("figure :", figure);
    if (!figure) {
      req.flash("errMsg", "Figure not found.");
      return res.redirect(`/${req.params.id}`);
    }
    res.render("index", { figure });
  } catch (error) {
    console.log("---> Actual error <---");
    console.log(error);
    req.flash("errMsg", error.message);
    res.redirect("/");
  }
};
