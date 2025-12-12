import express from 'express';
import { data } from './data.js';
import path from 'path';
const __dirname = import.meta.dirname;

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', './views');

app.get('/', (req, res) => {
  res.render('index', { message: 'THIS WORKS', data: data });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
