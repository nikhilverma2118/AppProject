import express from 'express'
import cors from 'cors'

const app = express()
import { dataSourceApp } from './dbConfig/dbconfig'
import userRouter from './router/userRouter/router'
import adminRouter from './router/adminRouter/router'
import 'dotenv/config';
app.use(express.json())
app.use(cors())

const PORT = process.env.PORT || 9000

dataSourceApp.initialize()
    .then(() => {
        console.log("Db connected successfully")
    }).catch(() => {
        console.log("Somethig went wrong")
    })

app.use("/user", userRouter)
app.use("/admin", adminRouter)

app.listen(PORT, () => {
    console.log("server is running on")
})