import mongoose from "mongoose"
import Author from "../models/Author.js"

export async function findAll(req, res) {
    try {
        // const { page, limit, } = req.query//abbiamo destrutturato
        const { page } = req.query
        const authorsQuery = Author.find()//dammi tutti gli autori
        if (page && limit)
            if (page) {//se c'è page e limit la query dovrà filtrare gli autori
                // authorsQuery.skip((page - 1) * limit).limit(limit)//
                authorsQuery.skip((page - 1) * 1).limit(1)
            }

        const authors = await authorsQuery

        res.status(200).json(authors)
        // res.status(200).json({ page, limit })//per provare che la paginazione funzioni provandola su postman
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
                message: 'Invalid Author Id'
            })
        }
        const author = await Author.findById(id)
        if (!author) {
            return res.status(404).json({
                message: 'Author Not Found'
            })
        }
        res.status(200).json(author)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
export async function create(req, res) {
    try {
        const {
            name, surname, email, birthDate, avatar, password
        } = req.body
        const author = new Author({
            name, surname, email, birthDate, avatar, password
        })
        const newAuthor = await author.save()
        res.status(201).json(newAuthor)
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
                message: 'Invalid Author Id'
            })
        }
        const deletedAuthor = await Author.findByIdAndDelete(id)
        if (!deletedAuthor) {
            return res.status(404).json({
                message: 'Author Not Found'
            })
        }
        res.status(200).json({
            message: 'Author Deleted'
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
                message: 'Invalid Author Id'
            })
        }
        const {
            name, surname, email, birthDate, avatar
        } = req.body

        const updatedAuthor = await Author.findByIdAndUpdate(id, {
            name, surname, email, birthDate, avatar
        }, {
            returnDocument: 'after'
        })
        if (!updatedAuthor) {
            return res.status(404).json({
                message: 'Author Not Found'
            })
        }
        res.status(200).json(updatedAuthor)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export async function uploadAvatar(req, res) {
    try {
        const { id } = req.params


        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid Author Id'
            })
        }
        if (!req.file) {
            return res.status(400).json({
                message: 'Invalid file'
            })
        }
        const author = await Author.findByIdAndUpdate(id, { avatar: req.file.path }, {
            returnDocument: 'after'
        })
        if (!author) {
            return res.status(404).json({
                message: 'Author Not Found'
            })
        }
        res.status(200).json(author)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
