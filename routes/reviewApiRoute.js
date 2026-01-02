const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../extra/asyncwrap.js");
const ExpressError=require("../extra/ExpressError.js");
const {reviewSchema}=require("../schema.js")
const review = require("../models/review.js");
const listing=require("../models/listing.js");
const { Isloggedin,isAuthor } = require("../middleware.js");
const reviewcontroller=require("../controller/review.js")
// =================================================
// review-schema middleware
const validatereview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body);
  if (error) {
    throw new ExpressError(400, error);
  } else {
    next();
  }
};

// =================================================
//review route 
router.post("/",Isloggedin,validatereview,wrapAsync(reviewcontroller.createreview ));
  //delete review
  router.delete("/:reviewId",Isloggedin,isAuthor,wrapAsync(reviewcontroller.deletereview));

module.exports=router;