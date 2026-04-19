import express from 'express'
import { findAll, findById, create, elimina, update, } from '../controllers/comments.js'
import { authentication } from '../middleware/authentication.js'
import { adminOnly } from '../middleware/adminOnly.js'

const commentRouter = express.Router()

commentRouter.get('/posts/:blogPostId/comments', findAll)
commentRouter.post('/posts/:blogPostId/comments', authentication, create)
commentRouter.get('/posts/:blogPostId/comments/:id', findById)
commentRouter.delete('/posts/:blogPostId/comments/:id', authentication, adminOnly, elimina)
commentRouter.put('/posts/:blogPostId/comments/:id', authentication, adminOnly, update)

export default commentRouter

