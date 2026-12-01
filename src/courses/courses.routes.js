import { Router } from "express";
const CourseRouter = Router()

import * as controller from "./courses.controller.js";
import upload from '../util/util.multer.js'

CourseRouter.get('/fetch', controller.fetchCourses)
CourseRouter.post('/create', controller.createCourse)
CourseRouter.put('/update/:id', controller.updateCourse)
CourseRouter.delete('/delete/:id', controller.deleteCourse)
CourseRouter.put('/upload-thumbnail/:id', upload.single('thumb'), controller.uploadThumbnail)

export default CourseRouter