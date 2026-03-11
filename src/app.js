import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs/promises';

const carsPath = path.join(import.meta.dirname, '..', 'cars.json');
const carsJson = await fs.readFile(carsPath, 'utf-8');
const cars = JSON.parse(carsJson);

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // GET /cars (контролер)
  if (method === 'GET' && url === '/cars') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify(cars));
  }

  // GET /cars/:carId (контролер) /cars/1 /cars/2 /cars/3
  if (method === 'GET' && url.startsWith('/cars/')) {
    const carId = url.split('/')[2];
    const car = cars.find((c) => c.id === carId);

    if (!car) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json');
      return res.end(JSON.stringify({ message: 'Car not found' }));
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify(car));
  }

  res.statusCode = 404;
  res.end('Route not found');
});

server.listen(3000, () => {
  console.log('Server is running on localhost:3000');
});
