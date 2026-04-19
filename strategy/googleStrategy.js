// import { Strategy as GoogleStrategy } from 'passport-google-oauth20'
// import dotenv from 'dotenv'

// dotenv.config()
// const googleStrategy = new GoogleStrategy({
//     clientID: process.env.GOOGLE_CLIENT_ID,
//     clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//     callbackURL: process.env.GOOGLE_CALLBACK_URL

// },
//     (accessToken, refreshToken, profile, done) => done(null, profile)
// )
// export default googleStrategy
import { Strategy as GoogleStrategy } from 'passport-google-oauth20'
import dotenv from 'dotenv'
import Author from '../models/Author.js'

dotenv.config()

const googleStrategy = new GoogleStrategy(
    {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL
    },
    async (accessToken, refreshToken, profile, done) => {
        try {
            const email = profile.emails?.[0]?.value

            if (!email) {
                return done(new Error("Email Google non disponibile"), null)
            }

            let author = await Author.findOne({ email })

            if (!author) {
                author = new Author({
                    name: profile.name?.givenName || "",
                    surname: profile.name?.familyName || "",
                    email,
                    avatar: profile.photos?.[0]?.value || "",
                    password: "GOOGLE_AUTH",
                    isAdmin: false
                })

                await author.save()
            }

            return done(null, author)
        } catch (error) {
            return done(error, null)
        }
    }
)

export default googleStrategy