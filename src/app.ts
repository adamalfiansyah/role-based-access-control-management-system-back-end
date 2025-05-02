import express, { Request } from 'express';
import connectDB from './config/db';
import Api from './routes/Api';
import cors from 'cors';

const app = express();

app.use(express.json());

// cors
const corsOptions = {
  origin: '*', // or an array of origins
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true, // if you need to handle cookies or authorization headers
};
app.use(cors(corsOptions));

// routes
app.use('/api', Api);

//connect to the database
connectDB();

export default app;
