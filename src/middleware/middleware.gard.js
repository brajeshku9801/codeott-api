import crypto from 'crypto'
import {error} from '../util/util.exeption.js'

export const rzpGard = (req, res, next) => {

    try{
        const rzpSignature = req.headers['x-razorpay-signature']

        if (!rzpSignature) {
            error('signature is not found !', 404)
        }

        const mySignature = crypto.createHmac('sha256', process.env.RZP_WEBHOOK_SECRET).update(JSON.stringify(req.body)).digest('hex')

        console.log('rzp signature - ', rzpSignature)
        console.log('my signature - ', mySignature)

        if (rzpSignature !== mySignature) {
            error('invalid signature', 403)
        }

        next()
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }

}