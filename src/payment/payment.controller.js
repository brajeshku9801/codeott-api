import paymentModel from "./payment.model.js"
import CourseModel from "../courses/courses.model.js"
import instance from "../util/rzp.config.js"
import {v4 as uniqueId} from 'uuid'
import fs from 'fs'

export const fetchPayment = async (req, res) => {
    try{
        const payments = await paymentModel.find().populate('course').sort({createdAt: -1})
        res.json(payments)
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const create_order = async (req, res) => {
    try{
        const id = req.params.id
        const course = await CourseModel.findById(id)

        const real_price = course.price - (course.price*course.discount)/100

        const order = await instance.orders.create({
            amount: Math.round(real_price*100),
            currency: 'INR',
            receipt: uniqueId(),
            notes: {
                rzp_key_id: process.env.RZP_KEY_ID,
                course_id: id,
                discount: course.discount
            }
        })

        res.json(order)
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

const paymentSuccess = async (rzp, res) => {
    try {
        const data = rzp.payload.payment.entity

        const recieved_payment = {
            user: data.notes.userId,
            course: data.notes.course_id,
            order_id: data.order_id,
            payment_id: data.id,
            currency: data.currency,
            amount: data.amount,
            discount: data.notes.discount,
            status: 'success'
        }

        await paymentModel.create(recieved_payment)

        console.log('payment success')
        res.json({ success: true })
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

const paymentFailed = async (rzp, res) => {
    try {
        const data = rzp.payload.payment.entity

        const recieved_payment = {
            user: data.notes.userId,
            course: data.notes.course_id,
            order_id: data.order_id,
            payment_id: data.id,
            currency: data.currency,
            amount: data.amount,
            discount: data.notes.discount,
            status: 'failed'
        }

        await paymentModel.create(recieved_payment)

        console.log('payment success')
        res.json({ success: true })
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
    res.json({success: true})
}

export const rzpWebhook = (req, res) => {
    
    const rzp = req.body.event

    fs.writeFileSync('payment.json', JSON.stringify(req.body, null, 2))

    if(rzp === 'payment.authorized'){
        paymentSuccess(req.body, res)
        return
    }

    if(rzp === 'payment.failed'){
        paymentFailed(req.body, res)
        return
    }

    res.json({success: true})
}