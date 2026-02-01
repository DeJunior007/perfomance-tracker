import express from 'express';
import cors from 'cors';
import sessionRoutes from './routes/session.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/sessions', sessionRoutes);

app.get('/health', (_, res) => {
  return res.json({ status: 'ok' });
});

export default app;
