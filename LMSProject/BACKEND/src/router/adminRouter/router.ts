import express from 'express'
import { login } from '../../controller/adminController/adminController'
const adminRouter=express.Router()

adminRouter.post("/login",login)


export default adminRouter