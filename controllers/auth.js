import mongoose from "mongoose"
import Author from "../models/Author.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { Resend } from 'resend';

export async function register(req, res) {
    try {
        const { email, password, name, surname, birthDate, avatar } = req.body

        // cerco se author esiste già
        let author = await Author.findOne({ email: email })

        // se esiste già, blocco la registrazione
        if (author) {
            return res.status(400).json({
                message: 'Utente già registrato'
            })
        }

        // password hashata prima di salvare
        const hashedPassword = await bcrypt.hash(password, 10)
        // console.log("PASSWORD REGISTER RICEVUTA:", password)
        // console.log("HASH GENERATO:", hashedPassword)

        // si crea il nuovo autore
        author = new Author({
            email,
            password: hashedPassword,
            name,
            surname,
            birthDate,
            avatar
        })

        await author.save()

        // se tutto andato bene genero il jwt
        const token = jwt.sign(
            {
                id: author._id,
                email: author.email,
                  isAdmin: author.isAdmin
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '24h'
            }
        )

        const resend = new Resend(process.env.RESEND_API_KEY);

        resend.emails.send({
            from: 'onboarding@resend.dev',
            to: author.email,
            subject: 'Welcome to Strive Blog',
            html: `<p>Ciao,<br><br>
            benvenuto su Strive Blog!!<br>
            Siamo felici di averti con noi.<br><br>

            Il tuo account è stato creato con successo e da questo momento puoi iniziare a esplorare tutto ciò che abbiamo preparato per te.<br><br>

            Grazie per aver scelto Strive Blog.<br><br>

            A presto,<br>
            Il team di Strive Blog</p>`
        });

        return res.status(201).json({
            message: 'Registrazione completata',
            token,
             isAdmin: author.isAdmin
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}


export async function login(req, res) {

    try {
        const { email, password } = req.body
        // console.log("BODY LOGIN:", req.body)
        // console.log("EMAIL RICEVUTA:", email)
        // console.log("PASSWORD RICEVUTA:", password)

        let author = await Author.findOne({ email: email })//qui trovo l'autore
        // console.log("AUTHOR TROVATO:", author)

        if (!author) {//se non esiste credenziali errate
            return res.status(401).json({
                message: 'Credenziali errate'
            })
        }

        // console.log("PASSWORD LOGIN RICEVUTA:", password)
        // console.log("HASH NEL DB:", author.password)
        // confrontare password inserita con password hashata nel DB
        const result = await bcrypt.compare(password, author.password)

        // console.log("RISULTATO BCRYPT:", result)
        // se password sbagliata errore
        if (!result) {
            return res.status(401).json({
                message: 'Credenziali errate'
            })
        }

        // generare JWT se email esiste e password è corretta
        const token = jwt.sign(
            {
                id: author._id,
                email: author.email,
                 isAdmin: author.isAdmin
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '24h'
            }
        )

        return res.status(200).json({
            message: 'Login effettuato',
            token,
             isAdmin: author.isAdmin
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}
// export async function googleCallback(req, res) {

//     const user = req.user
//     return res.status(200).json(user)
// }
export async function googleCallback(req, res) {
    try {
        const author = req.user

        const token = jwt.sign(
            {
                id: author._id,
                email: author.email,
                isAdmin: author.isAdmin
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '24h'
            }
        )

        return res.redirect(
            `http://localhost:5173/login-success?token=${token}&isAdmin=${author.isAdmin}`
        )
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}