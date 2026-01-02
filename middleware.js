const review = require("./models/review");
module.exports.Isloggedin=(req,res,next)=>{
  
     if(!req.isAuthenticated()){
      req.session.redirect=req.originalUrl
    req.flash("error","you must be loged in")
    return res.redirect("/login")
  }
  next();
}
module.exports.IsSavedUrl=(req,res,next)=>{
  if(req.session.redirect){
    res.locals.redirectUrl=req.session.redirect;
     delete req.session.redirect;
  }
  next()
}
module.exports.isAuthor=async(req,res,next)=>{
  let {id,reviewId}=req.params;
 let foundReview = await review.findById(reviewId);  
  if (!foundReview.author.equals(res.locals.curruser._id)) {
    req.flash("error","you did'nt post this review")
    return res.redirect(`/listing/${id}`)
  }
next()
}