const cookieParser = require('cookie-parser');
const express = require('express');
const connectDB = require('./Config/database');
const app = express();
const noticeRoute = require('./Routes/noticeroute')
const authRoute = require('./Routes/authroute')





const cors = require('cors')
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())

const corsOption = {
    origin: "http://localhost:5173",
    credentials:true
}
app.use(cors(corsOption))

app.use("/api/notice", noticeRoute)
app.use("/api/auth", authRoute)



const port = 3000

app.listen(port, () => {
    connectDB(),
    console.log("server running")
})


