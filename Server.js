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


mongoose.connect("mongodb+srv://harshitchouhanbwr_db_user:QR2L6hE1dWZVCkYZ@cluster0.pjyfsmr.mongodb.net/blog-app")
.then(() => {
    console.log("MongoDB Atlas connected");
})
.catch((err) => {
    console.log(err);
});



app.listen(3000,()=>{
    console.log("Server is  running on port 3000");
})