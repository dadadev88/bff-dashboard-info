import express from 'express';
import dotenv from 'dotenv';
import apiRouter from './infrastructure/router';
import cors from 'cors';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.use('/api/v1', apiRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

export default app;

