import dotenv from 'dotenv'
import express from 'express'
import userRoutes from './routes.js'

dotenv.config()

const app = express()

app.use(express.json())

app.use('/api',userRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
    console.log('Server is runing at port 3000')
})


