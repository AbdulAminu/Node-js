import express from "express"
import userroute from "./route/userroute.js"


const app = express()

app.use(userroute)

app.listen(3000, ()=>{
    console.log(`server is running on port 3000`)
})