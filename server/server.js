import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import chatRoute from './routes/chatRoute.js';

dotenv.config();
// console.log(process.env.GEMINI_API_KEY);
const app = express();

app.use(cors());
app.use(express.json());
console.log(process.cwd());
app.get('/',(req,res)=>{
    res.json({
        message:"Backend Running"
    });
});

app.use('/api/chat',chatRoute);

const PORT = 5000;

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
});
    

