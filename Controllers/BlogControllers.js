
let Blog=require("../Models/BlogMOdel")

let  jwt = require("jsonwebtoken")


 async function getAllBlogs(req,res){
      let data=await Blog.find();
      res.send(data)
 }


 



async function createBlog(req, res) {
    try {
        let data = req.body;

        data.author = req.user.id;

        let newBlog = await Blog.create(data);

        res.send(newBlog);

    } catch (error) {
        res.send(error.message);
    }
}


 
async function updateBlog(req, res) {
    try {
        let id = req.query.id;

        let UpdateBlog = await Blog.findOneAndUpdate(
            {
                _id: id,
                author: req.user.id
            },
            {
                title: req.body.title,
                description: req.body.description,  
                category: req.body.category
            },
            { new: true }
        );

        if (!UpdateBlog) {
            return res.send("No blog to update");
        }

        res.send(UpdateBlog);

    } catch (error) {
        res.send(error.message);
    }
}


async function deleteBlog(req, res) {
    try {
        let id = req.query.id;

        let deletedBlog = await Blog.findOneAndDelete({
            _id: id,
            author: req.user.id
        });

        if (!deletedBlog) {
            return res.send("Blog not found or you are not the owner");
        }

        res.send("Blog deleted successfully");

    } catch (error) {
        res.send(error.message);
    }
}


async function getmyblogs(req,res){
    try{
        let blogs=await Blog.find({
            author:req.user.id
        })
        res.send(blogs)
    }
    catch(error){
        res.send(error.message);
    }

}

async function getBlogById(req,res){
    let blog=await Blog.findById(req.params.id);
   if(!blog){
    return res.send("Blog not found");
   }
   res.send(blog);
}


 module.exports={getAllBlogs,createBlog,updateBlog,deleteBlog,getmyblogs,getBlogById}