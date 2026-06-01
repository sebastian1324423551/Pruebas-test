import 'dotenv/config'
import express, { json } from 'express'
import cors from 'cors'
import router from './routes/producto.js'
import conectarDB from './config/db.js'

const app = express()
conectarDB()
app.use(json())
app.use(cors())
const PORT = process.env.PORT || 3000
app.use('/api/productos', router)

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`))
}

export default app
