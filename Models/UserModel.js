
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 20,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email address",
        ],
    },

    age: {
        type: Number,
        required: true,
        min: 13,
        max: 100,
    },

    password: {
        type: String,
        required: true,
        minlength: 8,
    },

    bio: {
        type: String,
        trim: true,
        maxlength: 250,
        default: "",
    },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
