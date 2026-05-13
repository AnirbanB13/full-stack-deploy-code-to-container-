import express from 'express';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors());

// API route //

app.get("/api/message", (req, res) => {
    res.json({message: "hello from chaicode server!"});
});

const PORT = 4000;

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});

