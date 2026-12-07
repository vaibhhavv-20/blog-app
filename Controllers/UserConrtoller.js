const { hashSync, compareSync } = require("bcryptjs");
let Users = require("../Models/UserModel");
let {validationResult}=require("express-validator")
const   jwt = require("jsonwebtoken");

const getAllUsers = async (req, res) => {
    const users = await Users.find();
    res.send(users);
};

const registerUser = async (req, res) => {
     let result=validationResult(req)
    let errors=result.errors;

    if(errors.length){
        let err=errors.map((ele)=>ele.msg)
        return res.send(err[0])
    }

    let data = req.body;

    let exstingUser = await Users.findOne({ email: data.email });

    if (exstingUser) {
        return res.send("user already exist");
    }

    let hashPassword = hashSync(data.password, 10);
    let newUser = await Users.create({ ...data, password: hashPassword });
    res.send(newUser);
};


const LoginUser = async (req, res) => {
    let data = req.body;

    let existingUser = await Users.findOne({
        email: data.email.trim().toLowerCase()
    });

    console.log("User Found:", existingUser);

    if (!existingUser) {
        return res.send("Register First");
    }

    let result = compareSync(data.password, existingUser.password);

    if (!result) {
        return res.send("wrong password");
    }

    let token=jwt.sign({id:existingUser._id},"thisisyourprivatekey")


    let user = existingUser.toObject();
    delete user.password;

    res.send({token,user});
};


const UpdateUser = async (req, res) => {
    await Users.findByIdAndUpdate(req.params.id, req.body);
    res.send("User Updated Successfully");
};

const DeleteUser = async (req, res) => {
    await Users.findByIdAndDelete(req.params.id);
    res.send("User Deleted Successfully");
};

module.exports = { getAllUsers, registerUser, UpdateUser, DeleteUser, LoginUser };