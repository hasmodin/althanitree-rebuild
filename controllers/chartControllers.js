
import Chart from "../models/Charts.js";
import { deleteFromGoogle, uploadToGCS } from "../helper/helper.js";


export const getChartIndex = async (req, res) => {
  try {
    let charts = await Chart.findAll({ raw: true });
    res.render("charts/index", { charts });
    //  console.log(charts)
  } catch (error) {
    req.flash("errMsg", error.message);
    return res.redirect("/admin");
  }
};

export const getNew = (req, res) => {
  res.render("charts/new");
};

export const getEditForm = async (req, res) => {
  try {
    let { id } = req.params;
    let chart = await Chart.findByPk(id);
    if (!chart) {
      req.flash("errMsg", "Chart not found!");
      return res.redirect("/admin/charts");
    }
    // console.log(chart)
    res.render("charts/edit", { chart });
  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/admin/charts");
  }
};

export const createChart = async (req, res) => {
  try {
    if(!req.file){
      req.flash("errMsg", "Please select image.");
      return res.redirect("/admin/charts/new");
    }
    const buffer = req.file.buffer;
    const mimetype = req.file.mimetype;
    const originalname = req.file.originalname;
    const imageUrl = await uploadToGCS(
      buffer,
      mimetype,
      originalname
    )
    const chart = await Chart.create({
      name: req.body.name,
      caption: req.body.caption,
      image: imageUrl,
    });
    // console.log(chart);
    req.flash("successMsg", "Chart created successfully!");
    res.redirect("/admin/charts");
  } catch (error) {
    req.flash("errMsg", error.message);
    return res.redirect("/admin/charts/new");
  }
};

export const updateChart = async(req, res) => {
    console.log(req.file);
    try {
        let {id} = req.params;
    const chart = await Chart.findByPk(id);
    if(!chart) {
        req.flash("errMsg", "Chart not found.");
        res.status(404).redirect("/admin/charts")    
    }

    const {name , caption} = req.body;
    const imageUrl = chart.image;
    if(req.file){
        const folder = process.env.CHART_FOLDER || "chart/";
         const uploadResult = await sendToGoogle(req.file, folder, true);
         imageUrl = uploadResult.url
    }

      // clean up the old image from GCS
      if(chart.image){
        const folderIndex = chart.image.indexOf(folder);
        if(folderIndex !== -1) {
            const oldFilePath = chart.image.slice(folderIndex)
            try {
                await deleteFromGoogle(oldFilePath)
            } catch (gcsErr) {
                console.log("Failed to delete old image from GCS", gcsErr.message)
            }
        }
      }
   // Chart update logic start here
    chart.set({
        name: name || chart.name,
        caption: caption || chart.caption,
        image: imageUrl
    });
    await chart.save();
    req.flash("successMsg", "Chart updated successfully!");
    return res.status(200).redirect("/admin/charts")
    } catch (error) {
        req.flash("errMsg", error.message);
        res.redirect("/admin/charts")
    }
}


export const deleteChart = async(req, res) => {
    try {
        let {id} = req.params;
        const chart = await Chart.findByPk(id);
        if(!chart) {
            req.flash("errMsg", "Chart not  found.");
            return res.redirect("/admin/charts")
        }
        await chart.destroy();
        req.flash("successMsg", "Chart deleted successfully!");
        res.redirect("/admin/charts")
    } catch (error) {
        req.flash("errMsg", error.message);
        res.redirect("/admin/charts");
    }
}