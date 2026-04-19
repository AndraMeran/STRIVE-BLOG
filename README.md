Strive Blog

link repository Strive Blog Frontend: https://github.com/AndraMeran/strive-blog-frontend

Full Stack Blog Application sviluppata con **MongoDB, Express, React e Node.js**.  
Gli utenti possono registrarsi, effettuare il login classico o con Google, leggere articoli, commentare i post e interagire sulla piattaforma dedicata al mondo del cinema
e delle serie TV.

# Features

# Autenticazione
- Registrazione utente
- Login con email e password
- Login / Registrazione con Google OAuth
- JWT Authentication
- Logout

# Blog Posts
- Visualizzazione lista post
- Dettaglio singolo post
- Creazione nuovi post
- Eliminazione post (solo Admin)
- Upload cover immagini con Cloudinary
- Ricerca post
- Paginazione

# Commenti
- Visualizzazione commenti
- Creazione commenti solo utenti registrati
- Nome reale autore commento
- Eliminazione commenti solo Admin
- Modifica commenti solo Admin

# Admin
- Gestione contenuti riservati
- Controllo ruoli con `isAdmin`
- Ho creato il mio profilo e lo reso Admin per poter avere solo io la possiiblità di eleminare post, stessa cosa anchei i commenti. 

# UI / UX
- Responsive layout
- Navbar dinamica
- Sidebar personalizzata
- Hover effects
- Cards moderne Bootstrap

# Stack MERN

# Frontend
- React
- React Router DOM
- React Bootstrap
- Bootstrap Icons
- CSS3

# Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

# Authentication
- JWT
- Passport.js
- Google OAuth 2.0
- bcrypt

# Services
- Cloudinary
- Resend

# Backend setup

```bash
cd backend
npm install
npm start
```

# Frontend setup

```bash
cd frontend
npm install
npm run dev
```


# Environment Variables

Create a `.env` file inside backend folder:

```env
PORT=3000
MONGO_URI=
JWT_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
RESEND_API_KEY=
```

#  Future Improvements
- Deploy con Vercel e Render
- Edit profile page
- Like system
- Save favorites
- Real admin dashboard
- Dark mode
- Newsletter
- Trending posts
- Search filters


#  Author

Developed by **Andra Meran**
