import express        from 'express'
import cors           from 'cors'
import helmet         from 'helmet'
import mongoSanitize  from 'express-mongo-sanitize'
import { errorHandler }   from './middleware/errorHandler.js'
import inquiryRoutes  from './routes/inquiry.routes.js'
import varietyRoutes  from './routes/variety.routes.js'
import authRoutes     from './routes/auth.routes.js'

const app = express()

// Security & middleware
app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }))
app.use(express.json())
app.use(mongoSanitize())

// Health check
app.get('/api/health', (req, res) =>
  res.json({ status: 'ok', project: 'Ananas by Globura', tier: 'backend' })
)

// Routes
app.use('/api/inquiries', inquiryRoutes)
app.use('/api/varieties', varietyRoutes)
app.use('/api/auth',      authRoutes)

// Global error handler
app.use(errorHandler)

export default app

