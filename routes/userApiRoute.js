const express = require("express");
const router = express.Router();
const user = require("../models/user.js");
const wrapAsync = require("../extra/asyncwrap.js");
const passport = require("passport");
const{IsSavedUrl}=require("../middleware.js")
const usercontroller=require("../controller/user.js")


module.exports = router;

router.get("/signup", usercontroller.signup);
router.post(
  "/signup",
  wrapAsync(usercontroller.setsignup)
);

router.get("/login", usercontroller.loginpage);

router.post(
  "/login",
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),IsSavedUrl,
  usercontroller.setlogin
);

router.get("/logout",usercontroller.logout)