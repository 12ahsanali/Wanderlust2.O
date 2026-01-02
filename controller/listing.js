const listing = require("../models/listing");

module.exports.index=async (req,res)=>{
   let allisting= await listing.find({});
  res.render("listings/index.ejs",{allisting})
}
module.exports.createform=(req, res) => {
  res.render("listings/create.ejs"); 
}
module.exports.showlisting=async (req, res) => {
  let { id } = req.params;
  const alisting = await listing.findById(id).populate({path:"review",populate:{path:"author"}}).populate("owner");
  console.log(alisting)
  res.render("listings/show.ejs", { alisting });
}
module.exports.createnewlisting=async (req, res,next) => {
  const newlist=new listing(req.body.list);
  newlist.owner=req.user._id;
  await newlist.save()
  req.flash("success","new listing created successfully")
  res.redirect("/listing");
 }
 module.exports.editlisting=async (req,res)=>{
   let { id } = req.params;
   const alisting = await listing.findById(id);
   res.render("listings/edit.ejs",{alisting})
 }
 module.exports.updatelisting=async(req,res)=>{
   let { id } = req.params;
   await listing.findByIdAndUpdate(id,{...req.body.list});
   req.flash("update","listing updated successfully")
   res.redirect(`/listing/${id}`);
 }
 module.exports.deletelisting=async(req,res)=>{
  let { id } = req.params;
 const deletelist=await listing.deleteMany({_id:id});
req.flash("deleted","listing deleted successfully")
res.redirect("/listing");
}