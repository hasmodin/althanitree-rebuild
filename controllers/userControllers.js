import {User, Figure} from "../models/index.js";



export const getAllUsers = async(req, res) => {
    try {
        let users = await User.findAll({
            attributes: {exclude: ["pwd"]},
            order: [["createdAt", "DESC"]],
            include: [{model: Figure, attributes: ['id', 'full_name'], required: false}]
        });
        
        // console.log(`Found ${users.length} users.`)
         return res.render("users/index", {users})
    } catch (error) {
        req.flash("errMsg", error.message);
        res.redirect("/admin");
    }
}

export const getEditForm = async(req, res) =>{
try {
         let {id} = req.params;
    let user = await User.findByPk(id, {
        attributes: {exclude: ["pwd"]}
    })
    if(!user){
        req.flash("errMsg", "User not found!")
        return res.redirect("/admin/users")
    }
    res.render("users/edit", {user})
} catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/admin/users")
}

}

export const getUserById = async(req, res) => {
  try {
      let {id} = req.params;
    let user = await User.findByPk(id, {
        attributes: {exclude: ["pwd"]}
    })
    if(!user){
        req.flash("errMsg", "User not found!")
        return res.redirect("/admin/users")
    }
    // console.log(user)
    res.render("users/edit", {user})
  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/admin/users");
  }
}

export const updateUser = async(req, res) => {
    try {
    let {id} = req.params;
    let {username, status, role} = req.body    

    let user = await User.findByPk(id);
    if(!user) {
        req.flash("errMsg", "User not found.");
        return res.redirect("/admin/users");
    }
    user.set({
        usr: username,
        status: status,
        type: role
    });
    await user.save();
    req.flash("successMsg", "User updated successfully!");
    return res.redirect("/admin/users")
    } catch (error) {
        req.flash("errMsg", error.message);
        return res.redirect("/admin/users")
    }
}

export const deleteUser = async(req,res) => {
    try {
        let {id} = req.params;
        let user = await User.findByPk(id);
        if(!user) {
            req.flash("errMsg", "User not found.");
            return res.redirect("/admin/users")
        }
       await user.destroy();
        req.flash("successMsg", "User deleted successfully.");
       return res.redirect("/admin/users");
    } catch (error) {
        req.flash("errMsg", error.message);
        res.redirect("/admin/users")
    }
}
