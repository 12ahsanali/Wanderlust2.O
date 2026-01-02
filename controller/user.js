const user=require("../models/user");
const review = require("../models/review");
const listing = require("../models/listing");


module.exports.signup=async (req, res) => {
  res.render("users/signup.ejs");
}
module.exports.setsignup=async (req, res) => {
    try {
      let { username, email, password } = req.body;
      const newuser = new user({ email, username });
      const registereduser = await user.register(newuser, password);
      console.log(registereduser);
      req.login(registereduser,(err)=>{
        if(err){
          return next(err);
        }
        req.flash("success", "Welcome to Wanderlust");
        res.redirect("/listing");
      })
    } catch (er) {
      req.flash("error", er.message);
      res.redirect("/signup");
    }
  }

  module.exports.loginpage=async (req, res) => {
  res.render("users/login.ejs");
}
module.exports.setlogin=async (req, res) => {
    req.flash("success", `${req.user.username}, welcome to Wanderlust!`);
    let rediurl=res.locals.redirectUrl || "/listing"
    // delete req.session.redirect;
    console.log(rediurl)
    res.redirect(rediurl)
  }

  module.exports.logout=async(req, res, next)=>{
  req.logout((err)=>{
    if(err){
      return next(err);
    }else{
      req.flash("success","you logged out successfully!");
      res.redirect("/listing")
    }
  })
}