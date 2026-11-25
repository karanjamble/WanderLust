const mongoose=require("mongoose");
const Schema=mongoose.Schema;


const listingSchema= new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    image:{
        url:{
        type:String,
        default:"https://media.istockphoto.com/id/625006196/photo/sunrise-on-a-tropical-island-palm-trees-on-sandy-beach.jpg?s=1024x1024&w=is&k=20&c=uhHI9Z72bp3XR1PJxlAQ1_Oi_y97eVDHwVN4uagb_bw=",
        set:(v)=>v===""?"https://media.istockphoto.com/id/625006196/photo/sunrise-on-a-tropical-island-palm-trees-on-sandy-beach.jpg?s=1024x1024&w=is&k=20&c=uhHI9Z72bp3XR1PJxlAQ1_Oi_y97eVDHwVN4uagb_bw=":v  
    },filename:{
        type:String,
        default:"listingimage"
    }},
    price:{
        type:Number
    },
    location:{
        type:String
    },
    country:{
        type:String
    }
})

const Listing=mongoose.model("Listing",listingSchema);

module.exports=Listing;