import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import crypto from 'node:crypto';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use((req, res, next) => {
  console.log(new Date());
  next();
});

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// GET /students
app.get('/students', (req, res) => {
  console.log('/students');
  res.status(200).json({ message: 'All studets' });
});

// GET /students/:studentId
app.get('/students/:studentId', (req, res) => {
  res.status(200).json({ message: `Student with id: ${req.params.studentId}` });
});

// POST /students
app.post('/students', (req, res) => {
  const newStudent = {
    ...req.body,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  res.status(201).json(newStudent);
});

app.get('/test-error', (req, res) => {
  throw new Error('Щось пішло не так!!!!!!!');
});

// 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// error middleware
app.use((err, req, res, next) => {
  const isProd = process.env.NODE_ENV === 'production';

  res.status(500).json({
    message: isProd ? 'Щось пішло не так :)' : err.stack,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
