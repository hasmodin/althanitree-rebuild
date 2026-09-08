import express from "express";
const router = express.Router();
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/email.js";
import User from "../models/User.js";


router.post("/", async (req, res) => {
    // console.log("---> HITS ROUTE <------")
    try {
        const turnstileToken = req.body["cf-turnstile-response"];
        if(!turnstileToken){
            req.flash("errMsg", "Please complete the security check.")
            return res.redirect("/admin/auths/login")
        }
        // validate token with CloudFlare API
        const secretKey = process.env.CLOUDFLARE_SECRET_KEY;
        const remoteIp = req.ip;
        const verifyResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",
            {
                method: "POST",
                headers:{
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams({
                    secret: secretKey,
                    response: turnstileToken,
                    remoteIp: remoteIp
                })
            }
        );
        const outcome = await verifyResponse.json();
        // console.log(outcome)

        // check cloudFlare verification result
        if(!outcome.success){
            req.flash("errMsg", "CAPTCHA validation failed. Please try again.");
            res.redirect("/admin/auths/login");
        }
// send email logic go here.
    
    let {email} = req.body;
    let from = 'Acme <onboarding@resend.dev>';
    let subject = "Forgot password";

    let user = await User.findOne({where:{usr: email} });
    console.log(user);
    if(!user) {
        req.flash("errMsg", "User not found.");r
        return res.redirect("/admin/auths/reset-forgot-password")
    }

    const token = jwt.sign({id:user.id, email:user.usr}, process.env.JWT_SECRET, {expiresIn: "15m"});
    // console.log(token);
    
    const resetUrl = `http://localhost:8080/admin/auths/forgot-password/${token}`
    const html = `
    <h1>Click link to set your new Password</h1>
    <a href="${resetUrl}" > ${resetUrl} </a>`

   sendEmail({from, to:email, subject, html})
   req.flash("successMsg", "Password reset Link sent to your email. Please check.");
   res.redirect("/admin/auths/login");
    } catch (error) {
        req.flash("errMsg", error.message);
        res.redirect("/admin/auths/reset-forgot-password")
    }




});

export default router;