const mongoose = require("mongoose");
const initData = require("./data.js");
const listing = require("../models/listing.js");

main().then(() => console.log("Connection is working"))
     .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initdb = async ()=>{
   await listing.deleteMany({});
   initData.data = initData.data.map((obj) => ({
  ...obj,
  category: "Trending"  // yahan apni desired category value dal do
}));
    initData.data=initData.data.map((obj)=>({ ...obj,owner:new mongoose.Types.ObjectId("68299d2e0fcfffe7ec0dd8c2")}))
   await listing.insertMany(initData.data);
    console.log("data is initialized in database")
} 
initdb();