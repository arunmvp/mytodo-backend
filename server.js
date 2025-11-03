import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import router from './Routes/Router.js'
import mongoose from 'mongoose'
dotenv.config()


const app = express()
app.use(cors())
app.use(express.json())


const PORT = process.env.PORT || 3001


app.use('', router)


mongoose.connect(process.env.MONGO_URL)
.then(()=> console.log("MongoDB Connected"))
.catch(()=> console.log("DB conection failed"))


app.listen(PORT, ()=>{
   console.log(`Port is running on ${PORT}`);
})



