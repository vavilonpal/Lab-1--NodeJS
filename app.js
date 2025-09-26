const express = require('express');
const path = require('path');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', taskRoutes);

app.use((req, res) => {
  res.status(404).render('404');
});


// конект шаблонизатора Пуг
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Запуск сервера
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
