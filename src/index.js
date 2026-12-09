import path from 'path'
import dotenv from 'dotenv'
dotenv.config()
const ENV = process.env

import express from 'express'
const app = express()
app.listen(ENV.PORT, () => console.log(`app is runing on port ${ENV.PORT}`))

import mongoose from 'mongoose'
mongoose.connect(ENV.DB_URL)
.then(()=> console.log('database connected !'))
.catch((err) => console.log('database connection failed !', err.message))

import cors from 'cors'
app.use(cors({
    origin: ENV.CLIENT_DOMAIN,
    credentials: true
}))

import cookieParser from 'cookie-parser'
app.use(cookieParser())

app.use("/files", express.static(path.join(process.cwd(), 'src', 'files')))

app.use(express.json())
app.use(express.urlencoded({extended: true}))

import AuhtRouter from './auth/auth.routes.js'
app.use('/auth', AuhtRouter)

import CourseRouter from './courses/courses.routes.js'
app.use('/course', CourseRouter)

import CategoryRouter from './category/category.routes.js'
app.use('/category', CategoryRouter)

import paymentRouter from './payment/payment.routes.js'
app.use('/payment', paymentRouter)