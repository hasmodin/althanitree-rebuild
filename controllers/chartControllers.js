import User from "../models/User.js"
import Chart from "../models/Charts.js";
import { sendToGoogle } from "../helper/helper.js";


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
        // console.log(chart)
        res.render("charts/edit", {chart})
    } catch (error) {
        req.flash("errMsg", error.message);
        res.redirect("/admin/charts");
        
        
    }
}

export const createChart = async(req, res) => {
    try {
        const {CHART_FOLDER} = process.env
        let {name, caption} = req.body;

        if(!req.file){
            req.flash("errMsg", "Please select an image file");
            return res.status(400).redirect("/admin/charts/new")
        }

        const uploadResult = await sendToGoogle(req.file, CHART_FOLDER, true);
        const chart = Chart.create({name, caption, image:uploadResult.url});
        console.log(chart);
        req.flash("successMsg", "Chart created successfully!");
        res.redirect("/admin/charts")

    } catch (error) {
        req.flash("errMsg", error.message);
        return res.status(500).redirect("/admin/charts/new")
    }
}