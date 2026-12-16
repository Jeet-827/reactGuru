import express from 'express'
import dotenv from 'dotenv'
import ImageKit from 'imagekit'
import cors from 'cors'
const app = express()

dotenv.config()


app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))

const imagekit = new ImageKit({
    publicKey:process.env.PUBLIC_KEY,
    privateKey:process.env.PRIVATE_KEY,
    urlEndpoint:process.env.URL_ENDPOINT
})



app.get('/', async (req,res)=>{
try {
    const auth = await imagekit.getAuthenticationParameters()
    res.status(201).json({message:"auth",publicKey:process.env.PUBLIC_KEY,...auth})
} catch (error) {
    res.status(501).json({message:error})
}
})




app.listen(3000,()=>{
    console.log('the server is running...')
})