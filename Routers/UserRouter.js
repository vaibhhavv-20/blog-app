
const express = require("express");
const Users = require("../Models/UserModel");
const { registerUser, getAllUsers, UpdateUser, DeleteUser, LoginUser } = require("../Controllers/UserConrtoller");

const router = express.Router();
const validator=require("../middleware/validator")

router.post("/register",validator, registerUser);
router.post("/login", LoginUser);

router.get("/data", getAllUsers);


router.put("/update", UpdateUser);

router.delete("/delete", DeleteUser);

module.exports = router;
