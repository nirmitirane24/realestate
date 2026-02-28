import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import fs from 'fs'
import { GoogleGenerativeAI } from '@google/generative-ai'

dotenv.config()

const app = express()
const port = process.env.PORT || 5000
const mongoUri =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/realestateapp'

console.log(
  'Gemini API key configured:',
  process.env.GEMINI_API_KEY != null && process.env.GEMINI_API_KEY !== '',
)

let agentManual = ''
try {
  const manualUrl = new URL('./realestate_manual.txt', import.meta.url)
  agentManual = fs.readFileSync(manualUrl, 'utf8')
  console.log('Loaded RealEstateApp manual for agent context')
} catch (error) {
  console.error('Could not load realestate_manual.txt', error)
}

// Basic middleware
app.use(
  cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
  }),
)
app.use(express.json())

function isDbConnected() {
  // 1 = connected
  return mongoose.connection.readyState === 1
}

// Mongoose models
const searchQuerySchema = new mongoose.Schema(
  {
    location: String,
    minBudget: String,
    maxBudget: String,
    bedrooms: String,
    propertyType: String,
  },
  { timestamps: true },
)

const contactSubmissionSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    intent: String,
    message: String,
  },
  { timestamps: true },
)

const callbackRequestSchema = new mongoose.Schema(
  {
    propertyId: String,
    propertyTitle: String,
    name: String,
    phone: String,
    visitPreference: String,
  },
  { timestamps: true },
)

const SearchQuery = mongoose.model('SearchQuery', searchQuerySchema)
const ContactSubmission = mongoose.model(
  'ContactSubmission',
  contactSubmissionSchema,
)
const CallbackRequest = mongoose.model('CallbackRequest', callbackRequestSchema)

// Routes
app.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    message: 'RealEstateApp backend is running',
    dbConnected: isDbConnected(),
    agentConfigured:
      process.env.GEMINI_API_KEY != null && process.env.GEMINI_API_KEY !== '',
  })
})

app.post('/api/searches', async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ message: 'Database not connected' })
  }
  try {
    const query = await SearchQuery.create(req.body)
    res.status(201).json(query)
  } catch (error) {
    console.error('Error saving search query', error)
    res.status(500).json({ message: 'Failed to save search query' })
  }
})

app.post('/api/contact', async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ message: 'Database not connected' })
  }
  try {
    const submission = await ContactSubmission.create(req.body)
    res.status(201).json(submission)
  } catch (error) {
    console.error('Error saving contact submission', error)
    res.status(500).json({ message: 'Failed to save contact submission' })
  }
})

app.post('/api/callbacks', async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ message: 'Database not connected' })
  }
  try {
    const callback = await CallbackRequest.create(req.body)
    res.status(201).json(callback)
  } catch (error) {
    console.error('Error saving callback request', error)
    res.status(500).json({ message: 'Failed to save callback request' })
  }
})

app.post('/api/agent-chat', async (req, res) => {
  const { message } = req.body || {}

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ message: 'Message is required' })
  }

  console.log('Agent chat called. GEMINI_API_KEY present:', !!process.env.GEMINI_API_KEY)

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ message: 'Agent is not configured' })
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
    const manualSection = agentManual
      ? `Here is the RealEstateApp user manual you must rely on when answering:\n\n${agentManual}\n\n`
      : ''
    const prompt = `
You are an AI real estate agent for an Indian real estate website called RealEstateApp.
Be friendly, concise, and helpful. Focus on budgets in INR, Indian cities,
and residential properties like apartments, villas, and independent houses.
If a question is unrelated to real estate or this app, politely explain that you are only able
to help with property and RealEstateApp-related questions.

${manualSection}

User question: ${message}
`

    const result = await model.generateContent(prompt)
    const reply = result?.response?.text?.() || 'Sorry, I could not generate a response.'

    res.json({ reply })
  } catch (error) {
    console.error('Error in agent chat', error)
    res.status(500).json({ message: 'Failed to get agent reply' })
  }
})

async function connectWithRetry() {
  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    })
    console.log('Connected to MongoDB')
  } catch (error) {
    console.error(
      'Failed to connect to MongoDB. Retrying in 5s...',
      error?.message || error,
    )
    setTimeout(connectWithRetry, 5000)
  }
}

// Start HTTP server immediately; DB can connect later.
app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`)
  console.log(`MongoDB URI: ${mongoUri}`)
})

connectWithRetry()

