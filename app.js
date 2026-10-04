import dotenv from "dotenv";

if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}



import express from "express";
import path from "path";
import engine from "ejs-mate";
import flash from "connect-flash";
import session from "express-session";
import methodOverride from "method-override";
import cookieParser from "cookie-parser";
import { connectionDB } from "./database/index.js";
import { fileURLToPath } from "url";
import { isLoggedIn } from "./middleware/isLoggedIn.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRouts.js";
import emailRoute from "./routes/emailRoute.js";
import chartRoutes from "./routes/chartRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import figureRoutes from "./routes/figureRoutes.js";
import i18next from "./config/i18n.js";
import middleware from "i18next-http-middleware";
import SequelizeStoreFactory from "connect-session-sequelize";
import {sequelize} from "./database/index.js"
import Chart from "./models/Charts.js";


const app = express();
const PORT = process.env.PORT;

// Re-create dirname for ES module

const __filename = fileURLToPath(import.meta.url);
console.log(__filename);
const __dirname = path.dirname(__filename);
console.log(__dirname);

app.engine("ejs", engine);

// set ejs as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// to serve public files
app.use(express.static(path.join(__dirname, "public")));

// connection to database
await connectionDB();

// body parser
app.use(express.json()); // to parse json data
app.use(express.urlencoded({ extended: true })); // to parse URL encoded HTML form data


// Initialize sequelize session store
const SequelizeStore = SequelizeStoreFactory(session.Store);
const sessionStore = new SequelizeStore({
  db: sequelize,
  tableName: 'Session', // name of the table created in Mysql
  checkExpirationInterval: 15 * 60 * 1000, // clear expired sessions in every 15 min 
  expiration: 24 * 60 * 60 * 1000 // 24 hours in milliseconds
})
// create table in mysql automatically
 sessionStore.sync()
 
// cookie parser
app.use(cookieParser());

//  initializing session
const sessionOptions = {
  store: sessionStore,
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true, // Prevent XSS attack
    secure: process.env.NODE_ENV === "production", // Requires HTTPS in production
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    sameSite: "lax", // Prevent CSRF attacks
  },
};
app.use(session(sessionOptions));

// middleware
app.use(flash());
app.use(methodOverride("_method"));

app.use(middleware.handle(i18next));

// sending locals variable to ejs files
app.use(async (req, res, next) => {
  res.locals.successMsg = req.flash("successMsg");
  res.locals.errMsg = req.flash("errMsg");
  res.locals.cloudFlare_site_key = process.env.CLOUDFLARE_SITE_KEY;
  res.locals.ADMIN_EMAIL = process.env.ADMIN_EMAIL;
  res.locals.t = req.t; // for translation
  res.locals.currentLng = req.language || 'ar';
  res.locals.currUser = req.session.user;
  res.locals.dir = 'rtl';
  res.locals.charts = await Chart.findAll({raw: true}) || [];
      // console.log("middleware charts :", res.locals.charts)
  

  next();
});

// render landing page
app.get("/landing", (req, res) => {
    res.render("landing")
} )

// Redirect root URL directly to figure ID 1
app.get('/', (req, res) => {
    if(!req.session.landed){
       req.session.landed = true;
       return req.session.save((err) => {
        if(err) console.log("Session save error: ", err);
        return res.redirect("/landing")
       }); 
  }
  return res.redirect('/1');
});

// testing session routes
app.get("/test-session", (req, res) => {
  req.session.test = "Session working!";
  res.send(
    "Session set! Now check browser Application tab for connect.sid.",
  );
});

// testing language converter
app.get("/test-lang", (req, res) => {
  res.json({
    detectedLang: req.language,
    sheikh: req.t("sheikh"),
    bin: req.t("bin"),
  
  });
});

// Admin routes
app.get("/admin", isLoggedIn, (req, res) => {
  res.render("admin/index");
});

// All Routes
app.use("/", feedbackRoutes);
app.use("/", figureRoutes);
app.use("/", messageRoutes);

app.use("/admin/charts", chartRoutes);
app.use("/email", emailRoute);
app.use("/admin/users", userRoutes);
app.use("/admin/auths", authRoutes);

// Page not found route
app.use((req, res, next) => {
  res.status(404).send(`
    <h1 style="color: #e63946; font-family: system-ui, sans-serif; text-align: center; margin-top: 20vh;">
      Page Not Found.
    </h1>
  `);
});

// Global error handler
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).send('Something broke!');
// });

app.listen(PORT, () => {
  console.log(`Al-thanitree rebuild is running on ${PORT}`);
});
