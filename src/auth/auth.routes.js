import { Router } from "express";
const AuhtRouter = Router()

import * as controller from './auth.controller.js'
import upload from "../util/util.multer.js";

AuhtRouter.post('/signup', controller.signup)
AuhtRouter.post('/recieve-mail', controller.receive_mail)
AuhtRouter.post('/login', controller.login)
AuhtRouter.get('/session', controller.session)
AuhtRouter.get('/logout', controller.logout)
AuhtRouter.put('/profile-picture/:id', upload.single('pic'), controller.uploadProfilePicture)

export default AuhtRouter