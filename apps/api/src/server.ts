import express from 'express';
import cors from 'cors';

const app = express()
const PORT = 3333

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.json("Api rodando!")
})

app.post('/api/lead', async (req, res) => {
    console.log(req.body)
    res.json({status: "leads recebidos"})
})


app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`)
})