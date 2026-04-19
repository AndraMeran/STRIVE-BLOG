import express from 'express'
import { findAll, findById, create, elimina, update, uploadCover } from '../controllers/blogPosts.js'
import parser from '../middleware/cloudinary.js'
import { authentication } from '../middleware/authentication.js'
import { adminOnly } from '../middleware/adminOnly.js'



const blogPostRouter = express.Router()
blogPostRouter.get('/', findAll)
blogPostRouter.get('/:id', findById)
blogPostRouter.post('/', authentication, create)
blogPostRouter.delete('/:id', authentication, adminOnly, elimina)
blogPostRouter.put('/:id', authentication, adminOnly, update)
blogPostRouter.patch('/:id/cover', authentication, adminOnly, parser.single('cover'), uploadCover)

export default blogPostRouter