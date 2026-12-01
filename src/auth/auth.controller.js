import query from "../template/query.template.js";
import { smtp_mailer_me } from "../util/config.mailer.js";
import { error } from "../util/util.exeption.js";
import AuthModel from "./auth.model.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const receive_mail = async (req, res) => {
    try{
        const payload = {
            to: req.body.to,
            subject: req.body.subject,
            msg: query(req.body.fullname, req.body.subject, req.body.message)
        }

        const result = await smtp_mailer_me(payload)

        res.json({message: result})
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const uploadProfilePicture = async (req, res) => {
    try{
        const id = req.params.id

        const url = `http://localhost:8080/files/picture/${req.file.filename}`

        await AuthModel.findByIdAndUpdate(id, {picture: url}, {new: true})

        res.json({message: 'profile picture uploaded !'})
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const signup = async (req, res) => {
    try{
        await AuthModel.create(req.body)
        res.json({message: 'signup success !'})
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

const createToken = async (user, res) => {

    const payload = {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
        mobile: user.mobile,
        picture: user.picture,
        role: user.role
    }

    const access_token = await jwt.sign(payload, process.env.ACCESS_TOKEN, {'expiresIn': '15m'})
    const refresh_token = await jwt.sign(payload, process.env.REFRESH_TOKEN, {'expiresIn': '7d'})

    res.cookie('accessToken', access_token, {
        domain: 'localhost',
        maxAge: 840000, // 14m in millisecond
        secure: false,
        httpOnly: true
    })

    res.cookie('refreshToken', refresh_token, {
        domain: 'localhost',
        maxAge: 518400000, // 7d in millisecond
        secure: false,
        httpOnly: true
    })

    res.json({message: 'Login success', role: user.role})
}

export const login = async (req, res) => {
    try{
        const {email, password} = req.body

        const user = await AuthModel.findOne({email})

        if(!user){
            error('user not found !', 404)
        }

        const isValidPass = await bcrypt.compare(password, user.password)

        if(!isValidPass){
            error('invalid username or password', 403)
        }

        createToken(user, res)
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const session = async (req, res) => {
    try{
        const {accessToken} = req.cookies

        if(!accessToken){
            error('Bad request', 400)
        }

        const user = await jwt.verify(accessToken, process.env.ACCESS_TOKEN)

        res.json(user)
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const logout = async (req, res) => {
    try{
        res.cookie('accessToken', null, {
            domain: 'localhost',
            maxAge: 0, 
            secure: false,
            httpOnly: true
        })

        res.cookie('refreshToken', null, {
            domain: 'localhost',
            maxAge: 0,
            secure: false,
            httpOnly: true
        })

        res.json({message: 'Logout success !'})
    }
    catch(err){
        console.log(err)
        res.status(err.status || 500).json({message: err.message})
    }
}