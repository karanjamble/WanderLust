const express=require("express");
const mongoose=require("mongoose");
const app=express();
const Listing=require("./models/listing.js");
const path=require("path");

const MONGOOSE_URL="mongodb://127.0.0.1:27017/wanderLust"
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));

async function main() {
  await mongoose.connect(MONGOOSE_URL);

}

main()
.then((res)=>{
    console.log("connection successful");
})
.catch((err)=>{
    console.log(err);
})
//listing route
app.get("/listings",async(req,res)=>{
    const allListings=await Listing.find();
    res.render("./listings/listing.ejs",{allListings});
})

//show route
app.get("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    const listing= await Listing.findById(id);
    res.render("listings/show.ejs",{listing})
})


app.get("/",(req,res)=>{
    res.send("working")
})

app.listen(8080,()=>{
    console.log("server is listeing on port 8080");
})