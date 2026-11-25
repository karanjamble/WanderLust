const mongoose=require("mongoose");
const Listing=require("../models/listing.js");
const data = require("./data.js");

const MONGOOSE_URL="mongodb://127.0.0.1:27017/wanderLust"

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

const initDB=async () => {
    await Listing.insertMany(data);
}
initDB();