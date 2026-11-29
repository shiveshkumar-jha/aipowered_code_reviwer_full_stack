import express from 'express';
import airoutes from './routes/ai.routes.js'; 
import cors from 'cors';

const app = express();
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Middleware to parse JSON request bodies
app.use('/ai', airoutes); //url is /ai/get-response?prompt=your_prompt_here

export default app;