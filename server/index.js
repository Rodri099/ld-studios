const express   = require('express')
const mongoose  = require('mongoose')
const cors      = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/contact', require('./routes/contact'))

app.get('/', (req, res) => {
  res.json({ message: '🚀 LD Studios API funcionando' })
})

const PORT      = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB conectado')
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('❌ Error conectando MongoDB:', err.message)
  })