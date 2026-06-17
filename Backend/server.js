import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import userRouter from './routes/userRoutes.js';
import incomeRouter from "./routes/incomeRoutes.js"
import connectDB from './config/db.js';


dotenv.config();
const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// DB
connectDB();

// ROUTES
app.use('/api/user', userRouter);
app.use('/api/income', incomeRouter);

app.get('/', (req, res) => {
    res.send("server working");
});

app.listen(process.env.PORT, () => {
    console.log(`server is running at http://localhost:${process.env.PORT}`);
});