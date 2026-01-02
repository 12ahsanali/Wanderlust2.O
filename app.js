const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const ejsMate = require('ejs-mate');
const methodOverride=require("method-override");
const { validate } = require("./models/review.js");
const listingrouter=require("./routes/listingApiRoute.js");
const reviewrouter=require("./routes/reviewApiRoute.js");
const userrouter=require("./routes/userApiRoute.js");
const session=require("express-session");
const flash=require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const user=require("./models/user.js");
const { serialize } = require("v8");
const port=8080;
// ==================================================================
// database connection
main().then(()=>{console.log("connection is wokring")})
.catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}
// ==================================================================
app.set("view engine" , "ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"views")));
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate)
app.use(express.json());
app.use(express.urlencoded({extended :true}));

//===================================routing===============================================
// landing page route
app.get('/landingpage', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'landingpage', 'index.html'));
});
//home page
app.get("/",(req,res)=>{
 res.redirect("/landingpage")
})
// =======================================================================
// sessions
const secretoption={
  secret:"supersecret",
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge:7 * 24 * 60 * 60 * 1000,
    httpOnly:true
  }
}
app.use(session(secretoption));
app.use(flash());

app.use(passport.session())
app.use(passport.initialize())
passport.use(new LocalStrategy(user.authenticate()))
passport.serializeUser(user.serializeUser())
passport.deserializeUser(user.deserializeUser())

app.use((req,res,next)=>{
  res.locals.success=req.flash("success");
  res.locals.deleted = req.flash("deleted");
  res.locals.update = req.flash("update");
  res.locals.error = req.flash("error");
  res.locals.curruser=req.user;
  next();
})
// =======================================================================
// routes of listing ,review
app.use("/listing",listingrouter);
app.use("/listing/:id/review", reviewrouter)
app.use("/", userrouter)
// =======================================================================
//Error handling middleware
app.use((err, req, res, next) => {
  let {status=500,message="something went wrong"}=err;
  console.log(message)
   res.status(status).render("listings/error.ejs", { 
    message,
    status
  });
});
// ==========================================================================
app.listen(port,()=>{
    console.log(`server is listening to port ${port}`)
})
