const express=require("express");
const app=express();
const session=require("express-session")

app.use(session({secret:"secretstring"}))
app.use(flash())
app.get("/test ",(req,res)=>{

    res.send("this is new page")
})


app.listen(3000,(req,res)=>{
    console.log(`server is listening to port 3000`)
})