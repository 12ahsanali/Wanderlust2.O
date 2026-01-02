const review = require("../models/review");
const listing = require("../models/listing");

module.exports.createreview=async(req,res)=>{
  let nlisting=await listing.findById(req.params.id); 
  let newreview= new review(req.body.review) 
  newreview.author=req.user._id;
  nlisting.review.push(newreview);

  await newreview.save();
  await nlisting.save();
   req.flash("success","new review is created !")
   res.redirect(`/listing/${nlisting._id}`);
  }
  module.exports.deletereview=async(req,res)=>{
    let {id,reviewId}=req.params;
    await listing.findByIdAndUpdate(id,{$pull:{review:reviewId}})
    await review.findByIdAndDelete(reviewId);
    req.flash("deleted","Review is deleted !")
  res.redirect(`/listing/${id}`)

}