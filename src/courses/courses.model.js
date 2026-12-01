import {model, Schema} from 'mongoose'

const CourseSchema = new Schema({
    title: {
        type: String,
        lowercase: true,
        trim: true,
        required: true
    },

    category: {
        type: String,
        lowercase: true,
        trim: true,
        required: true
    },

    price: {
        type: Number,
        trim: true,
        required: true
    },

    discount: {
        type: Number,
        default: 0
    },

    duration: {
        type: String,
        required: true
    },

    thumbnail: {
        type: String,
        default: null
    },

    description: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    }

}, {timestamps: true})

const CourseModel = model('Course', CourseSchema)
export default CourseModel