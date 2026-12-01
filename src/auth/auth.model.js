import {Schema, model} from 'mongoose'
import bcrypt from 'bcrypt'

const AuthSchema = new Schema({

    fullname: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true,
        index: true
    },

    mobile: {
        type: Number,
        required: true
    },

    password: {
        type: String,
        required: true
    },

    picture: {
        type: String,
        default: null
    },

    role: {
        type: String,
        default: 'user',
        enum: ['user']
    }

}, {timestamps: true})

AuthSchema.pre('save', async function(next){
    const enc_pass = await bcrypt.hash(this.password.toString(), 12)
    this.password = enc_pass
    next
})

const AuthModel = model('User', AuthSchema)
export default AuthModel