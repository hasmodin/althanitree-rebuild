export const roleBasedAuth = (...allowedRoles) =>{
    return (req, res, next) => {
        if(!req.session || !req.session.user){
            req.flash("errMsg", "Please login to access this page.");
            return res.redirect("/admin/auths/login");
        }
        const userRole = req.session.user.type;
        const hasAccess = allowedRoles.includes(userRole);

        if(!hasAccess){
            req.flash("errMsg", "You do not have permission to access this resource.");
            return res.redirect("/admin/users")
        }
        
   return  next();
} 
}