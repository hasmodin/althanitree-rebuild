import User from "../models/User.js";

export const isLoggedIn = async(req, res, next) => {
    try {
    if(!req.session.user || !req.session.user.id){
        req.flash("errMsg", "You must login to proceed.");
        return res.redirect("/admin/auths/login")
    }

    let currentUser = await User.findByPk(req.session.user.id)
    if(!currentUser) {
        req.session.destroy();
        req.flash("errMsg", "Session invalid, Please log in again.")
        return res.redirect("/admin/auths/login")
    }
    req.user = currentUser;


    next()
    } catch (error) {
        next(error);
    }

}