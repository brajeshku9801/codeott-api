import CourseModel from "./courses.model.js";
import { error } from "../util/util.exeption.js";   

export const uploadThumbnail = async (req, res) => {
    try{
        const id = req.params.id

        const url = `http://localhost:8080/files/thumbnail/${req.file.filename}`

        await CourseModel.findByIdAndUpdate(id, {thumbnail: url}, {new: true})

        res.json({message: 'thumbnail uploaded !'})
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const fetchCourses = async (req, res) => {
    try{
        const courses = await CourseModel.find().sort({createdAt: -1})
        res.json(courses)
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const createCourse = async (req, res) => {
    try{
        await CourseModel.create(req.body)
        res.json({message: 'Course created !'})
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const updateCourse = async (req, res) => {
    try{
        const {id} = req.params
        const course = await CourseModel.findByIdAndUpdate(id, req.body, {new: true})

        if(!course){
            error('course not found', 404)
        }

        res.json({message: 'Changes saved !'})
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const deleteCourse = async (req, res) => {
    try{
        const {id} = req.params
        const course = await CourseModel.findByIdAndDelete(id)

        if(!course){
            const err = new Error('course not found !')
            err.status = 404
            throw err
        }

        res.json({message: 'course deleted !'})
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}
