import {Schema, model} from 'mongoose'

const CategorySchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    }
}, {timestamps: true})

const CategoryModel = model('Category', CategorySchema)
export default CategoryModel