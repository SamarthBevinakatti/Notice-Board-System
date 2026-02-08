const mongoose = require('mongoose')

const connectDB = async () => {
    await mongoose.connect("mongodb://localhost:27017/notice").then(()=> {
        console.log("mongodb connected")
    }).catch((error) => {
        console.log("error in mongodb", error.message)
    })
}
module.exports = connectDB