import CategoryModel from "./category.model.js";
import { error } from "../util/util.exeption.js";

export const fetchCategories = async (req, res) => {
    try{
        const categories = await CategoryModel.find()
        res.json(categories)
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const createCategory = async (req, res) => {
    try{
        const category = await CategoryModel.create(req.body)
        res.json(category)
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const updateCategory = async (req, res) => {
    try{
        const {id} = req.params
        const category = await CategoryModel.findByIdAndUpdate(id, req.body, {new: true})

        if(!category){
            error('category not found', 404)
        }

        res.json(category)
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}

export const deleteCategory = async (req, res) => {
    try{
        const {id} = req.params
        const category = await CategoryModel.findByIdAndDelete(id)

        if(!category){
            error('category not found', 404)
        }

        res.json({message: 'category deleted !'})
    }
    catch(err){
        res.status(err.status || 500).json({message: err.message})
    }
}
