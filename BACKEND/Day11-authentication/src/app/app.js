import express from 'express';
import jwt from "jsonwebtoken";

const app = express();

app.use(express.json())

app.get("/api", (req, res)=>{
    res.status(200).json({
        message: "Welcome to the authentication API"
    })
})

app.post("/api/auth/register",(req, res)=>{
    const {email, name, password } = req.body

    /**
     save data to db
     */

    const token = jwt.sign(
        {
        email,name

    },
    "6c9dd00af42aba62bc5c292dab0c2f1a6abc254d9fbfa129a9aa25dda155fe7c8f0256eac9c9ff9217cb2d4ed54e8cd5f747f51745e77ced"
)
    res.status(201).json({
        message:"User Created Successfully",
        data:{
            user:{
                 email, name
            },
           token
        }
    })
})

export default app;