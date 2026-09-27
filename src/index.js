const express = require('express')
const path = require('path')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(express.static(path.join(__dirname, '../public')))

app.get('/api', (req, res) => {
  res.json({
    status: true,
    message: 'REST API is running',
    version: '1.0.0'
  })
})

app.get('/api/test', (req, res) => {
  res.json({
    status: true,
    message: 'API test successful',
    timestamp: new Date().toISOString()
  })
})

app.use((req, res) => {
  res.status(404).json({
    status: false,
    message: 'Endpoint not found',
    path: req.originalUrl
  })
})

app.use((err, req, res, next) => {
  console.error(err)

  res.status(500).json({
    status: false,
    message: 'Internal server error'
  })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
