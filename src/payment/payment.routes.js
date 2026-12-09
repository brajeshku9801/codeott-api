import {Router} from 'express'
const paymentRouter = Router()

import * as controller from './payment.controller.js'

paymentRouter.get('/', controller.fetchPayment)
paymentRouter.post('/create-order', controller.create_order)

export default paymentRouter