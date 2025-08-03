 import express from 'express';
import cors from 'cors';
import db from './db.js';
import studentRouter from './route/studentRouter.js';
import contactRouter from './route/contactRouter.js'


const app = express();



// Middlewares
app.use(cors());



app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', studentRouter);
app.use('/api', contactRouter);

app.get('/', (req, res) => {
  res.send('API is running 🟢');
});


app.listen(process.env.PORT, () => {
  console.log('Server is running on port ');
});