const express = require('express');
const path = require('path');
const postsRouter = require('./routes/posts');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', postsRouter);

app.use((req, res) => {
  res.status(404).render('404', { message: 'Page not found.' });
});

app.listen(PORT, () => {
  console.log(`Blog app running at http://localhost:${PORT}`);
});
