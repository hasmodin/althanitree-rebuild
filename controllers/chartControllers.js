import User from "../models/User.js"
import Chart from "../models/Charts.js";


export const getChartIndex = async (req, res) => {
   try {
    let charts = await Chart.findAll({row: true});
     res.render("charts/index", {charts})
    //  console.log(charts)
   } catch (error) {
    req.flash("errMsg", error.message);
    return res.redirect("/admin")
   }
}

export const getNew = (req, res) => {
    res.render("charts/new");
}

export const getEditForm = async(req, res) => {
    try {
        let {id} = req.params;
        let chart = await Chart.findByPk(id)
        if(!chart) {
            req.flash("errMsg", "Chart not found!");
            return res.redirect("/admin/charts")
        }
        console.log(chart)
        res.render("charts/edit", {chart})
    } catch (error) {
        req.flash("errMsg", error.message);
        res.redirect("/admin/charts");
        
        
    }
}

