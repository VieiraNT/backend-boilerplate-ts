import express from 'express'
import cors from 'cors'
import { router } from './routes/index'
import { errorHandler } from './middlewares/error.middleware'

export const app = express()

app.use(cors({
  origin: '*',
  credentials: true, 
}))

app.use(express.json())


app.use('/api', router)


app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})


app.use(errorHandler)
