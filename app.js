const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', './views');

app.get('/', (req, res) => {
  res.render('index', { message: 'THIS WORKS' });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
