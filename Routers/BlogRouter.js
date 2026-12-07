const express=require("express");
const { getAllBlogs, createBlog, updateBlog, deleteBlog,getmyblogs,getBlogById } = require("../Controllers/BlogControllers");
const checkLogin = require("../middleware/CheckLogin");
const router=express.Router()

router.get("/",getAllBlogs);

router.get("/my-blogs", checkLogin, getmyblogs);

router.get("/:id", getBlogById);

router.post("/add",checkLogin,createBlog);

router.put("/update",checkLogin,updateBlog)

router.delete("/delete",checkLogin,deleteBlog)


module.exports=router;