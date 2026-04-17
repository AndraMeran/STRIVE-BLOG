import mongoose from 'mongoose'
import bcrypt from 'bcrypt'

const AuthorSchema = new mongoose.Schema({
    name: String,
    surname: String,
    email: {
        type: String,
        required: true,
        unique: true
    },
    birthDate: String,
    avatar: String,
    password: String,
    isAdmin: {
        type: Boolean,
        default: false
    }

})
// AuthorSchema.pre('save', async function () {//prima di fare save deve eseguire la funzione di sotto, di generare un salt e poi sovvracrivere il campo hash

//     if (!this.isModified('password')) {//qui controlliamo che la passowrd è stata modificare se si viene hashata di nuovo 
//         return
//     }

//     //qui criptiamo la password
//     const salt = await bcrypt.genSalt(10)
//     this.password = await bcrypt.hash(this.password, salt)//prima del salvataggio deve hashare la password

// }
// )
const Author = mongoose.model('Author', AuthorSchema)


export default Author