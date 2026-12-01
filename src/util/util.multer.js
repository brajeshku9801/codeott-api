import multer from 'multer'
import path from 'path'

const storage = multer.diskStorage({
    destination: (req, file, next) => {
        const thumbanil = path.join(process.cwd(), 'src', 'files', 'thumbnail')
        const picture = path.join(process.cwd(), 'src', 'files', 'picture')
        
        const folder_name = file.fieldname === 'thumb' ? thumbanil : picture
        next(null, folder_name)
    },
    filename: (req, file, next) => {
        next(null, file.originalname)
    }
})

const upload = multer({storage})
export default upload
