import { Router } from "express";
const CategoryRouter = Router()

import * as controller from "./category.controller.js";

CategoryRouter.get('/fetch', controller.fetchCategories)
CategoryRouter.post('/create', controller.createCategory)
CategoryRouter.delete('/delete/:id', controller.deleteCategory)

export default CategoryRouter