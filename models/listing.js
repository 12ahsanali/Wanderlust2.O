const mongoose=require("mongoose");
const { type } = require("os");
const { stringify } = require("querystring");
const review = require("./review.js");
const schema=mongoose.Schema;

const listingschema=new schema({
    title:{
        type:String,
        require:true
    },
    description:String,
    image:{
        type:String,
        default:"https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg" ,
        set: (v)=> v ==="" ? "https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg" : v  },
    price:{
        type:Number,
    },
    location:String,
    country:String,
    review:[
        {
             type:mongoose.Schema.Types.ObjectId,
            ref:"review",
        }
    ],
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    category:{
        type:String,
        enum:["Trending","Hotels","Budget Rooms","Iconic Cities","Luxury Places","Beach Houses","Desert Camps","Traditional Homes","Lake View"]
    }
})

listingschema.post("findOneAndDelete", async(listing)=>{
if(listing){
    await review.deleteMany({_id:{$in:listing.review}})
}
});

const listing =mongoose.model("listing",listingschema);
module.exports=listing;