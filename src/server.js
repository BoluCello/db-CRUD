import express from "express";
import "dotenv/config";
import mongoose from "mongoose";
import authRoute from "./routes/authRoute.js"

const app = express();


app.use(express.json())
app.use(express.urlencoded({extended: true}))



// BANK DATABASE
// --------------
// Users Profile:
// Transactions:
// User Auth:

app.get("/", (req, res) => {
  res.status(200).send({ message: "Hi from home" });
});









// middlewares

app.use('/auth', authRoute)









// Server and Db

const PORT = process.env.PORT || 3000

const startServer = async () => {
    // Connect db before starting server

    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Database has connected successfully')

        const server = app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
        })

        // Error handling for Server

        server.on('error', (err) => {
            console.error('Error starting server: ', err)
            process.exit(1)
        })

    } catch (error) {
        console.error('Startup failed:', error)
        process.exit(1)
    }
}

startServer()