import mongoose from "mongoose"
import BlogPost from "../models/BlogPost.js"

export async function findAll(req, res) {
    try {
        const { blogPostId } = req.params
        console.log(blogPostId)
        if (!mongoose.Types.ObjectId.isValid(blogPostId)) {
            return res.status(400).json({
                message: 'Invalid BlogPost Id'
            })
        }
        const post = await BlogPost.findById(blogPostId)
        if (!post) {
            return res.status(404).json({
                message: 'BlogPost Not Found'
            })
        }
        res.status(200).json(post.comments)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export async function findById(req, res) {
    try {
        const { blogPostId, id } = req.params
        if (!mongoose.Types.ObjectId.isValid(blogPostId)) {
            return res.status(400).json({
                message: 'Invalid BlogPost Id'
            })
        }
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid comment Id'
            })
        }
        const blogPost = await BlogPost.findById(blogPostId)

        if (!blogPost) {
            return res.status(404).json({
                message: 'BlogPost Not Found'
            })
        }
        const comment = blogPost.comments.id(id)
        if (!comment) {
            return res.status(404).json({
                message: 'Comment Not Found'
            })
        }
        res.status(200).json(comment)

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
export async function create(req, res) {
    try {
        const { blogPostId } = req.params
        if (!mongoose.Types.ObjectId.isValid(blogPostId)) {
            return res.status(400).json({
                message: 'Invalid BlogPost Id'
            })
        }

        const { text } = req.body
        const author = `${req.authUser.name} ${req.authUser.surname}`
        const post = await BlogPost.findById(blogPostId)
        if (!post) {
            return res.status(404).json({
                message: 'BlogPost Not Found'
            })
        }
        post.comments.push({
            text, author
        })
        await post.save()
        res.status(201).json(post.comments[post.comments.length - 1])
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
export async function elimina(req, res) {
    try {
        const { blogPostId, id } = req.params
        if (!mongoose.Types.ObjectId.isValid(blogPostId)) {
            return res.status(400).json({
                message: 'Invalid Comment Id'
            })
        }
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid comment Id'
            })
        }
        const blogPost = await BlogPost.findById(blogPostId)
        if (!blogPost) {
            return res.status(404).json({
                message: 'BlogPost Not Found'
            })
        }
        const comment = blogPost.comments.id(id)
        if (!comment) {
            return res.status(404).json({
                message: 'Comment Not Found'
            })
        }
        comment.deleteOne()
        await blogPost.save()
        res.status(200).json({ message: 'comment deleted' })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
export async function update(req, res) {
    try {
        const { blogPostId, id } = req.params
        const { text } = req.body

        if (!mongoose.Types.ObjectId.isValid(blogPostId)) {
            return res.status(400).json({
                message: 'Invalid Comment Id'
            })
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid comment Id'
            })
        }

        const blogPost = await BlogPost.findById(blogPostId)

        if (!blogPost) {
            return res.status(404).json({
                message: 'BlogPost Not Found'
            })
        }

        const comment = blogPost.comments.id(id)

        if (!comment) {
            return res.status(404).json({
                message: 'Comment Not Found'
            })
        }

        comment.text = text

        await blogPost.save()

        res.status(200).json(comment)

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}