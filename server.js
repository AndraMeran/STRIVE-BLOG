import express from 'express'
import dotenv from 'dotenv'
import { connect } from './db.js'
import authorRouter from './routes/authors.js'
import blogPostRouter from './routes/blogPosts.js'
import cors from 'cors'
import commentRouter from './routes/comments.js'
import authRouter from './routes/auth.js'
import googleStrategy from './strategy/googleStrategy.js'
import passport from 'passport'


dotenv.config()
connect()
const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())//collegare il backend al frontend abilita il backend a connessioni da tutti

app.use(express.json())
app.get('/', (request, response) => {
    response.status(200).json({ message: 'ciao mondo' })
})
passport.use(googleStrategy)
app.use(passport.initialize())
app.use('/authors', authorRouter)
app.use('/blogPosts', blogPostRouter)
app.use('/', commentRouter)
app.use('/auth', authRouter)


app.listen(process.env.PORT, () => {
    console.log('server in ascolto')
})