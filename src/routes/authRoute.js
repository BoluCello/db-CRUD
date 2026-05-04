import express from "express";
import User from "../models/User.js"
import bcrypt from "bcrypt"


const router = express.Router()

router.post('/register', async ( req, res ) => {
    try {
        const { email, password } = req.body

        // after getting the input, treat edge cases just like we do in DSA

        // case 1.. Wrong or no input

        if(!email || !password){
            res.status(400).json({error: "Invalid input"})
        }

        // case 2.. previously registered address
        // always await!!!!
        
        const existingUser = await User.findOne({email})
        if(existingUser){
            res.status(400).json({error: "User already exists"})
        }


        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            email,
            password: hashedPassword
        })

        res.status(201).json({
            id: user._id,
            email: user.email
        })
        
    } catch (error) {
        res.status(500).json({error: error.message})
    }
})


export default router