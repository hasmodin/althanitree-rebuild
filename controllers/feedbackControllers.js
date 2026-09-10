import Feedback from "../models/Feedback.js";
import { verifyTurnstileToken } from "../utils/cloudFlare.js";

export const getFeedbackForm = async(req, res) => {
  try {
    const feedbacks = await Feedback.findAll({
     where: {
      status: 'done'
     } , 
      limit: 5
    });
    
    res.render("feedbacks/new", {feedbacks});
  } catch (error) {
    req.flash("errMsg", error.message);
    return res.redirect("/feedbacks")
  }
  
};

export const createFeedback = async (req, res) => {
  try {
    const turnstileToken = req.body["cf-turnstile-response"];
    const remoteIp = req.headers["cf-connecting-ip"] || req.ip;

    const isValidCaptcha = await verifyTurnstileToken(turnstileToken, remoteIp);
    if (!isValidCaptcha) {
      req.flash("errMsg", "CAPTCHA verification failed. Please try again.");
      return res.status(400).redirect("/admin/auths/login");
    }

    // create feedback logic start here.

    await Feedback.create(req.body);
    req.flash("successMsg", "Thank you for your Message.");
    res.status(201).redirect("/");
  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/feedbacks");
  }
};

export const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.render("feedbacks/index", { feedbacks, currentStatus: "" });
  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/admin/feedbacks");
  }
};

export const getFeedbackById = async (req, res) => {
  try {
    const feedback = await Feedback.findByPk(req.params.id);
    console.log(feedback.id);
    if (!feedback) {
      req.flash("errMsg", "Feedback not found!");
      return res.redirect("/admin/feedbacks");
    }
    res.render("feedbacks/edit", { feedback });
  } catch (error) {
    req.flash("errMsg", error.message);
    return res.redirect("/admin/feedbacks");
  }
};

export const getFeedbackByStatus = async (req, res) => {
  //   console.log("---> HITS ROUTE <---");
  try {
    const statusName = req.params.status;
    // console.log(statusName);

    const feedbacks = await Feedback.findAll({
      where: { status: statusName },
      order: [["createdAt", "DESC"]],
    });
    res.render("feedbacks/index", { feedbacks, currentStatus: statusName });
  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/admin/feedbacks");
  }
};


export const updateFeedback = async(req, res) => {
    try {
        const feedback = await Feedback.findByPk(req.params.id);
        if(!feedback) {
            req.flash("errMsg", "Feedback not found.");
            return res.redirect("/admin/feedbacks")
        }

        feedback.set({
            name: req.body.name,
            email: req.body.email,
            message: req.body.message,
            status: req.body.status
        });
        const updatedFeedback = await feedback.save();
        // console.log(updatedFeedback);
        req.flash("successMsg", "Feedback updated successfully!");
        return res.redirect("/admin/feedbacks")  

    } catch (error) {
        req.flash("errMsg", error.message);
        return res.redirect(`/admin/feedbacks/${req.params.id}/edit`)
    }
}


export const deleteFeedback = async(req, res) => {
try {
        const feedback = await Feedback.findByPk(req.params.id);
    if(!feedback){
        req.flash("errMsg", "Feedback not found.")
        return res.status(404).redirect("/admin/feedbacks")
    }
    await feedback.destroy();
    req.flash("successMsg", "Feedback deleted Successfully!.");
    return res.status(200).redirect("/admin/feedbacks")
} catch (error) {
    req.flash("errMsg", error.message);
    res.status(400).redirect("/admin/feedbacks")   
}
}