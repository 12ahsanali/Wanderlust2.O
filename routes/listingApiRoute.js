const express=require("express");
const router=express.Router();
const wrapAsync=require("../extra/asyncwrap.js");
const {listingschema}=require("../schema.js")
const ExpressError=require("../extra/ExpressError.js");
const listing=require("../models/listing.js");
const {Isloggedin}=require("../middleware.js");
const listingcontroller = require("../controller/listing.js");

const { index } = require("../controller/listing.js");
// =========================================================
// listing-schema middleware
const validatelisting=(req,res,next)=>{
let {error}=listingschema.validate(req.body)
  if(error){
    throw new ExpressError(400, error)
  }else{
    next();
  }
}
// ========================================================
//category route
router.get("/category/:categoryName", wrapAsync(async (req, res) => {
    const { categoryName } = req.params;
    const listings = await listing.find({ category: categoryName });
    res.render("listings/index", { listings });
}));
//category filter
router.get('/', async (req, res) => {
  const category = req.query.category;

  let filter = {};
  if (category) {
    filter.category = category;  // filter by clicked category
  }
  const allisting = await listing.find(filter);
  res.render('listings/index', { allisting });
});
//index route
router.get("/", wrapAsync(listingcontroller.index))
//create route
router.get("/new", Isloggedin , listingcontroller.createform);
//show route
router.get("/:id", wrapAsync(listingcontroller.showlisting));
//create or submittion route after entrying data in create page  
router.post("/",Isloggedin,validatelisting,wrapAsync(listingcontroller.createnewlisting) );
// edit rouyte
router.get("/:id/edit",Isloggedin,wrapAsync(listingcontroller.editlisting))
// update route
router.put("/:id",Isloggedin,validatelisting,wrapAsync(listingcontroller.updatelisting) )
//delete route
router.delete("/:id",Isloggedin,wrapAsync(listingcontroller.deletelisting));


module.exports=router;