const express=require("express");
const mongoose=require("mongoose");
const app=express();
const Listing=require("./models/listing.js");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate =require("ejs-mate");
const MONGOOSE_URL="mongodb://127.0.0.1:27017/wanderLust"

app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate)
app.use(express.static(path.join(__dirname,"public")));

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
//new route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs");
})

//create route
app.post("/listings",async(req,res)=>{
    let newListing=new Listing(req.body.listing);
    console.log(newListing);
    await newListing.save();
    res.redirect("/listings")
})

//edit route
app.get("/listings/:id/edit",async (req,res)=>{
    let {id}=req.params;
    const listing= await Listing.findById(id);
    res.render("listings/edit.ejs",{listing})
})
//edit route save
app.put("/listings/:id",async(req,res)=>{
     let {id}=req.params;
     await Listing.findByIdAndUpdate(id,{...req.body.listing});
     res.redirect(`/listings/${id}`)
})

//delete route
app.delete("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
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