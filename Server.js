const express=require("express");
const app=express();
const mongoose=require("mongoose");
const cors=require("cors")
const router=require("./Routers/UserRouter")
const BlogRouter=require("./Routers/BlogRouter")


app.use(cors());
app.use(express.json())


app.use("/user",router);
app.use("/blog",BlogRouter)


mongoose.connect("mongodb://localhost:27017/blog-app").then(()=>{
    console.log("connected to blog-app");
})



app.listen(3000,()=>{
    console.log("Server is  running on port 3000");
})