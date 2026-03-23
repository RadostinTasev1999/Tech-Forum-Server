import express from "express";
import cors from "cors"

const app = express();
const PORT = 8080

const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET','POST','PUT','DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}

app.use(cors(corsOptions)); // allow requests from frontend origin
app.use(express.json()); //parse JSON request body

app.get('/api/ping', (req, res) => {
    res.status(200).json({ message: "Server is alive"})
})

app.listen(PORT,() => {
    console.log(`Server is listening on PORT: ${PORT}`)
})