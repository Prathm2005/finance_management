const express= require("express");
const dotenv=require("dotenv");
const connectDB=require("./config/db.js")
const user=require("./routes/user_route.js");
const record= require("./routes/record_route.js")
dotenv.config();
connectDB();

const app=express();
app.use(express.json());


app.use("/api/users",user);
app.use("/api/records",record);

const PORT=5000||process.env.PORT;
app.listen(PORT,()=>{
    console.log(`Server running at ${PORT}`);
    
})