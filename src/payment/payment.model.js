import {Schema, model} from 'mongoose'

const paymentSchema = new Schema({

    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    course: {
        type: Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },

    order_id: {
        type: String,
        required: true
    },

    payment_id: {
        type: String,
        required: true
    },

    currency: {
        type: String,
        default: 'INR'
    },

    amount: {
        type: Number, 
        required: true
    },

    discount: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        required: true,
        enum: ['failed', 'success']
    }

}, {timestamps: true})

const paymentModel = model('Payment', paymentSchema)
export default paymentModel