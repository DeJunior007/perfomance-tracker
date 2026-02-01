import app from './app';
import { connectDatabase } from './utils/database';

const PORT = process.env.PORT || 3333;

async function start() {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`🚀 API running on port ${PORT}`);
  });
}

start();
