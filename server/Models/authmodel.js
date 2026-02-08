const mongoose = require('mongoose')

const authSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum: ["Admin", "Student"],
    },
})

module.exports = mongoose.model("Auth", authSchema)