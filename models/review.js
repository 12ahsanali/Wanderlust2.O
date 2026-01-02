const mongoose=require("mongoose");
const schema=mongoose.Schema;

const reviewSchema =new schema({
    comment:String,
    rating:{
        type:Number,
        max:5,
        min:1
    },
    created_at:{
        type:Date,
        default:Date.now()
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
})
module.exports=mongoose.model("review",reviewSchema);