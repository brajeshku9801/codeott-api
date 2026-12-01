import dotenv from 'dotenv'
dotenv.config()

import nodemailer from "nodemailer";

const mailer = nodemailer.createTransport({
    service: 'gmail',
    port : 587,
    secure: false,
    auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASS
    }
})

export const smtp_mailer_me = async (payload) => {
    try{
        const option = {
            from: payload.to,
            to : process.env.SMTP_EMAIL,
            subject: payload.subject,
            html: payload.msg
        }

        await mailer.sendMail(option)
        return 'Email sent !'
    }
    catch(err){
        console.log(err.message)
    }
}

export const smtp_mailer = async (payload) => {
    try{
        const option = {
            from: process.env.SMTP_EMAIL,
            to : payload.to,
            subject: payload.subject,
            html: payload.msg
        }

        await mailer.sendMail(option)
        return 'Email sent !'
    }
    catch(err){
        console.log(err.message)
    }
}