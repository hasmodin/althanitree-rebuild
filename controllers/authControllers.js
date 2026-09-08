import jwt from "jsonwebtoken";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import {userSchema} from "../libs/schemas/userSchema.js"


export const getLoginForm = (req, res) => {
  res.render("admin/auths/login");
};

export const getForgotPassForm = async (req, res) => {
  try {
    res.render("admin/auths/resetPasswordForm");
  } catch (error) {
    req.flash("errMsg", "Error while rendering form.");
    res.redirect("/admin/auths/login");
  }
};

export const getChangePasswordForm = (req, res) => {
    res.render("admin/auths/changePassword");
}

export const getForgotPasswordForm = (req, res) => {
    let {token} = req.params;
  res.render("admin/auths/forgotPassword", {token});
};

export const getRegisterForm = (req, res) => {
  res.render("admin/auths/register");
};

export const registerUser = async (req, res) => {
  try {
    const turnstileToken = req.body["cf-turnstile-response"];
    // 1. Check if Turnstile token is present
    if (!turnstileToken) {
      req.flash("errMsg", "Please complete the security check.");
      return res.redirect("/admin/auths/register");
    }

    // 2. Validate token with Cloudflare API
    const verifyResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: process.env.CLOUDFLARE_SECRET_KEY,
          response: turnstileToken,
          remoteIp: req.ip,
        }),
      }
    );

    const outcome = await verifyResponse.json();

    if (!outcome.success) {
      req.flash("errMsg", "CAPTCHA verification failed. Please try again.");
      return res.redirect("/admin/auths/register");
    }

    // Register user logic start here
    let { username, password, roles } = req.body;
    if (!username || !password || !roles) {
      req.flash("errMsg", "All fields are required");
      return res.redirect("/admin/users/register");
    }

    // const hashPassword = await bcrypt.hash(password, process.env.SALT || 10);
    const newUser = await User.create({
      usr: username,
      pwd: password,
      type: roles,
    });
    // console.log(newUser);
    if (!req.session.user) {
      req.session.user = {
        id: newUser.id,
        usr: newUser.usr,
        type: newUser.type,
      };
    }
    req.flash("successMsg", "User registered successfully!");
    res.redirect("/admin/figures");
  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/admin/auths/register");
  }
};

export const login = async (req, res) => {
  try {
    let { username, password } = req.body;

    const turnstileToken = req.body["cf-turnstile-response"];
    if (!turnstileToken) {
      req.flash("errMsg", "Please complete the security check.");
      return res.redirect("/admin/auths/login");
    }
    // validate token with CloudFlare API
    const secretKey = process.env.CLOUDFLARE_SECRET_KEY;
    const remoteIp = req.ip;
    const verifyResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: secretKey,
          response: turnstileToken,
          remoteIp: remoteIp,
        }),
      },
    );
    const outcome = await verifyResponse.json();
    console.log(outcome);

    // check cloudFlare verification result
    if (!outcome.success) {
      req.flash("errMsg", "CAPTCHA validation failed. Please try again.");
      res.redirect("/admin/auths/login");
    }

    // Standard User authentication logic.
    let user = await User.findOne({ where: { usr: username } });
    if (!user) {
      req.flash("errMsg", "Invalid username or password, Please try again!");
      return res.redirect("/admin/auths/login");
    }
    const isPasswordValid = await bcrypt.compare(password, user.pwd);
    if (!isPasswordValid) {
      req.flash("errMsg", "Invalid username or password");
      return res.redirect("/admin/auths/login");
    }

    if (!req.session.user) {
      req.session.user = {
        id: user.id,
        usr: user.usr,
        type: user.type,
      };
    }
    req.flash("Login Successfully!");
    console.log("Login successfully!");
    res.redirect("/admin/figures");
  } catch (error) {
    req.flash("errMsg", error.message);
    return res.redirect("/admin/auths/login");
  }
};

export const forgotPassword = async (req, res) => {
    console.log("---> HITS ROUTE <---")
  try {
    const turnstileToken = req.body["cf-turnstile-response"];
    if (!turnstileToken) {
      req.flash("errMsg", "Please complete the security check.");
      return res.redirect("/admin/auths/login");
    }
    // validate token with CloudFlare API
    const secretKey = process.env.CLOUDFLARE_SECRET_KEY;
    const remoteIp = req.ip;
    const verifyResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: secretKey,
          response: turnstileToken,
          remoteIp:remoteIp
        }),
      },
    );
    const outcome = await verifyResponse.json();
    // console.log(outcome);

    // check cloudFlare verification result
    if (!outcome.success) {
      req.flash("errMsg", "CAPTCHA validation failed. Please try again.");
     return  res.redirect("/admin/auths/login");
    }

    // forgot password login from here.
    let { new_pwd, confirm_pwd } = req.body;
    const { token } = req.params;
    if (!token) {
      req.flash("errMsg", "Token invalid or expire. Please try again.");
      return res.redirect(`/admin/auths/forgot-password/${token}`);
    }
    if (new_pwd !== confirm_pwd) {
      req.flash("errMsg", "Password do not match. Try again!");
      return res.redirect(`/admin/auths/forgot-password/${token}`);
    }
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    if(!decode.id){
        req.flash("errMsg", "Invalid token structure.");
        return res.redirect("/admin/auths/reset-forgot-password");
    }
    let user = await User.findByPk(decode.id);
    console.log(user);
    if (!user) {
      req.flash("errMsg", "User not found.");
      return res.redirect("/admin/auths/reset-forgot-password");
    }
    user.pwd = new_pwd;
    await user.save();
    req.flash("successMsg", "Password reset. please log in.");
    res.redirect("/admin/auths/login");
  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/admin/auths/reset-forgot-password");
  }
};


export const changePassword = async(req, res) => {
    try {

        const turnstileToken = req.body["cf-turnstile-response"];
    if (!turnstileToken) {
      req.flash("errMsg", "Please complete the security check.");
      return res.redirect("/admin/auths/login");
    }
    // validate token with CloudFlare API
    const secretKey = process.env.CLOUDFLARE_SECRET_KEY;
    const remoteIp = req.ip;
    const verifyResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: secretKey,
          response: turnstileToken,
          remoteIp:remoteIp
        }),
      },
    );
    const outcome = await verifyResponse.json();
    // console.log(outcome);

    // check cloudFlare verification result
    if (!outcome.success) {
      req.flash("errMsg", "CAPTCHA validation failed. Please try again.");
     return  res.redirect("/admin/auths/login");
    }

        // change password logic from here
        let {old_pwd, new_pwd, confirm_pwd} = req.body;
        if(new_pwd !== confirm_pwd) {
            req.flash("errMsg", "Password do not match. Try again.");
            return res.redirect("/admin/auths/change-password")
        }
        
        const isMatch = await bcrypt.compare(old_pwd, req.user.pwd);
        if(!isMatch){
          req.flash("errMsg", "Incorrect current password");
          return res.redirect("/admin/auths/change-password")
        }
      
        req.user.pwd = new_pwd;
        await req.user.save();
        req.flash("successMsg", "Password changed successfully.");
        res.redirect("/admin")     

    } catch (error) {
        req.flash("errMsg", error.message);
        return res.redirect("/admin/auths/change-password");
    }
}

export const logout = async (req, res) => {
  // Destroy session
  req.session.destroy((err) => {
    if (err) {
      req.flash("errMsg", "Could not log out. Please try again.");
      res.redirect("/admin");
    }
    // clear session cookie on client browser
    res.clearCookie("connect.sid");
    return res.redirect("/");
  });
};
