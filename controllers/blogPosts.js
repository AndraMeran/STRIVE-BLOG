import mongoose from "mongoose"
import BlogPost from "../models/BlogPost.js"


export async function findAll(req, res) {
    try {
        const page = parseInt(req.query.page) || 1
        const limit = 6
        const search = req.query.search || ""

        const query = {
            $or: [
                { title: { $regex: search, $options: "i" } },
                { category: { $regex: search, $options: "i" } },
                { content: { $regex: search, $options: "i" } }
            ]
        }

        const totalPosts = await BlogPost.countDocuments(query)

        const blogPosts = await BlogPost.find(query)
            .skip((page - 1) * limit)
            .limit(limit)

        res.status(200).json({
            currentPage: page,
            totalPages: Math.ceil(totalPosts / limit),
            totalPosts,
            postsPerPage: limit,
            blogPosts
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export async function findById(req, res) {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid Blog Post Id'
            })
        }

        const blogPost = await BlogPost.findById(id)

        if (!blogPost) {
            return res.status(404).json({
                message: 'Blog Post Not Found'
            })
        }

        res.status(200).json(blogPost)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export async function create(req, res) {
    try {
        const { category, title, cover, readTime, author, content } = req.body

        const blogPost = new BlogPost({
            category,
            title,
            cover,
            readTime: {
                value: readTime?.value,
                unit: readTime?.unit
            },
            author,
            content
        })

        const newBlogPost = await blogPost.save()
        res.status(201).json(newBlogPost)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export async function elimina(req, res) {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid Blog Post Id'
            })
        }

        const deletedBlogPost = await BlogPost.findByIdAndDelete(id)

        if (!deletedBlogPost) {
            return res.status(404).json({
                message: 'Blog Post Not Found'
            })
        }

        res.status(200).json({
            message: 'Blog Post Deleted'
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export async function update(req, res) {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid Blog Post Id'
            })
        }

        const { category, title, cover, readTime, author, content } = req.body

        const updatedBlogPost = await BlogPost.findByIdAndUpdate(
            id,
            {
                category,
                title,
                cover,
                readTime: {
                    value: readTime?.value,
                    unit: readTime?.unit
                },
                author,
                content
            },
            {
                returnDocument: 'after'
            }
        )

        if (!updatedBlogPost) {
            return res.status(404).json({
                message: 'Blog Post Not Found'
            })
        }

        res.status(200).json(updatedBlogPost)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export async function uploadCover(req, res) {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid BlogPost Id'
            })
        }

        if (!req.file) {
            return res.status(400).json({
                message: 'Invalid file'
            })
        }

        const blogPost = await BlogPost.findByIdAndUpdate(
            id,
            { cover: req.file.path },
            {
                returnDocument: 'after'
            }
        )

        if (!blogPost) {
            return res.status(404).json({
                message: 'Blog Post Not Found'
            })
        }

        res.status(200).json(blogPost)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}











// import mongoose from "mongoose"
// import BlogPost from "../models/BlogPost.js"

// export async function findAll(req, res) {
//     try {
//         const { page, limit } = req.query

//         const blogPostsQuery = BlogPost.find()//tra le parentesi di find si possono applicare i filtri, le query applicate su mongo Compass - se vuoto ci ritorna tutti la lista degli autori--se invece vogliamo applicare dei filtri possiamo metterli qui 
//         if (page && limit) {
//             blogPostsQuery.skip((page - 1) * limit).limit(limit)
//         }
//         const blogPosts = await blogPostsQuery
//         res.status(200).json(blogPosts)
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })
//     }
// }
// export async function findById(req, res) {
//     try {
//         const { id } = req.params

//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return res.status(400).json({
//                 message: 'Invalid Blog Post Id'
//             })
//         }
//         const blogPost = await BlogPost.findById(id)
//         if (!blogPost) {
//             return res.status(404).json({
//                 message: 'Blog Post Not Found'
//             })
//         }
//         res.status(200).json(blogPost)
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })
//     }
// }
// export async function create(req, res) {
//     try {
//         const {
//             category, title, cover, readTime: { value, unit }, author, content
//         } = req.body
//         const blogPost = new BlogPost({
//             category, title, cover, readTime: { value, unit }, author, content
//         })
//         const newBlogPost = await blogPost.save()
//         res.status(201).json(newBlogPost)
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })
//     }
// }
// export async function elimina(req, res) {
//     try {
//         const { id } = req.params

//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return res.status(400).json({
//                 message: 'Invalid Blog Post Id'
//             })
//         }
//         const deletedBlogPost = await BlogPost.findByIdAndDelete(id)
//         if (!deletedBlogPost) {
//             return res.status(404).json({
//                 message: 'Blog Post Not Found'
//             })
//         }
//         res.status(200).json({
//             message: 'Blog Post Deleted'
//         })
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })
//     }
// }
// export async function update(req, res) {
//     try {
//         const { id } = req.params

//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return res.status(400).json({
//                 message: 'Invalid Blog Post Id'
//             })
//         }
//         const {
//             category, title, cover, readTime: { value, unit }, author, content
//         } = req.body

//         const updatedBlogPost = await BlogPost.findByIdAndUpdate(id, {
//             category, title, cover, readTime: { value, unit }, author, content
//         }, {
//             returnDocument: 'after'
//         })
//         if (!updatedBlogPost) {
//             return res.status(404).json({
//                 message: 'Blog Post Not Found'
//             })
//         }
//         res.status(200).json(updatedBlogPost)
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })
//     }
// }
// export async function uploadCover(req, res) {
//     try {
//         const { id } = req.params


//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return res.status(400).json({
//                 message: 'Invalid BlogPost Id'
//             })
//         }
//         if (!req.file) {
//             return res.status(400).json({
//                 message: 'Invalid file'
//             })
//         }
//         const blogPost = await BlogPost.findByIdAndUpdate(id, { cover: req.file.path }, {
//             returnDocument: 'after'
//         })

//         if (!blogPost) {
//             return res.status(404).json({
//                 message: 'Blog Post Not Found'
//             })
//         }
//         res.status(200).json(author)
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })
//     }
// }
