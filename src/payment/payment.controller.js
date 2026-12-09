import paymentModel from "./payment.model.js"
import instance from "../util/rzp.config.js"
import {v4 as uniqueId} from 'uuid'

export const fetchPayment = async (req, res) => {
    try{
        const payments = await paymentModel.find().sort({createdAt: -1})
        res.json(payments)
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const create_order = async (req, res) => {
    try{
        const order = await instance.orders.create({
            amount: 5000,
            currency: 'INR',
            receipt: uniqueId()
        })

        res.json(order)
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}