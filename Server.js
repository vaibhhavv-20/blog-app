require("dotenv").config();
const express=require("express");
const app=express();
const mongoose=require("mongoose");
const cors=require("cors")
const router=require("./Routers/UserRouter")
const BlogRouter=require("./Routers/BlogRouter")


app.use(cors({
    origin: "https://blog-app-frontend-beta-neon.vercel.app"
}));
app.use(express.json())




app.use("/user",router);
app.use("/blog",BlogRouter)

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


app.listen(3000,()=>{
    console.log("Server is  running on port 3000");
})