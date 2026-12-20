const express = require('express')
const cors = require('cors')
const userRoutes = require('./routes/user.routes')

const app = express()

// Middlewares
app.use(cors())          // frontend (5173) ko backend (3000) se baat karne deta hai
app.use(express.json())  // JSON request body padhne ke liye

// Routes
app.use('/user', userRoutes)

module.exports = app