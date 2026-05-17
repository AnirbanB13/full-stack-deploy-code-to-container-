import express from 'express';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors());
app.use(cors({
  origin: ["http://localhost:5174",
           "http://localhost:5173",
           "http://localhost:3000"
           // add production URL 
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// API route //

app.get("/api/message", (req, res) => {
    res.json({message: "hello from chaicode server by hitesh!"});
});

app.get("/health", (req, res) => {
    res.status(200).json({status: "ok"});
});

const PORT = 4000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});
