import express from 'express';

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', service: 'express-api' });
});

app.listen(port, '127.0.0.1', () => {
  console.log(`Express API listening at http://127.0.0.1:${port}`);
});
