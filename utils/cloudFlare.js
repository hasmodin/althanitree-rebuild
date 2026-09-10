import axios from "axios";


export const verifyTurnstileToken = async(token, remoteIp) => async(req, res) => {
    if(!token ){
        req.flash("errMsg", "CloudFlare turnstile token not found.");
        return res.redirect("/admin/auths/login");
    }
    const secretKey = process.env.CLOUDFLARE_SECRET_KEY
    try {
        const response = await axios("https://challenges.cloudflare.com/turnstile/v0/siteverify", 
            {
                secret: secretKey,
                response: token,
                remoteIp:remoteIp

            }
        );
        return response.data.success;
    } catch (error) {
        req.flash("errMsg", error.message);
        res.redirect("/admin/auths/login");
    }
}