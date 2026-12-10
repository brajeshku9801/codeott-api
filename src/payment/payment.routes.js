import {Router} from 'express'
const paymentRouter = Router()

import * as controller from './payment.controller.js'
import { rzpGard } from '../middleware/middleware.gard.js'

paymentRouter.get('/', controller.fetchPayment)
paymentRouter.post('/create-order/:id', controller.create_order)
paymentRouter.post('/webhook', rzpGard, controller.rzpWebhook)

export default paymentRouter