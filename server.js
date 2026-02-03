import express from 'express'
import cors from 'cors'

const app = express()
const port = 3333

app.use(cors()) 
app.use(express.json())

app.get('/', (request, response) => {
  response.json({
    message: "Olá mundo, estou utilizando IA"
  })
})

app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`)
})