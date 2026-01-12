import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import { validateUser, validateArticle } from './middlewares/validate.mjs';
import { errorHandler } from './middlewares/errorHandler.mjs';
import { logRequests } from './middlewares/logger.mjs';
import { basicAuth } from './middlewares/auth.mjs';
import { checkArticlePermission } from './middlewares/permissions.mjs';

// Ініціалізація app
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.set('views', path.join(__dirname, 'views'));

// Тимчасові "дані"
const users = new Set(['123']);
const articles = new Set(['456']);

// Root
app.get('/', logRequests, (req, res) => {
  res.status(200).send('Get root route');
});

// Users routes
app.get('/users', (req, res) => {
  res.render('users/users.pug', {
    users: Array.from(users),
  });
});

app.post('/users', basicAuth, validateUser, (req, res) => {
  res.status(201).send('Post users route');
});

app.get('/users/:userId', (req, res) => {
  const { userId } = req.params;

  if (!users.has(userId)) {
    return res.status(404).send('Not Found');
  }

  res.render('users/user.pug', { userId });
});

app.put('/users/:userId', basicAuth, validateUser, (req, res) => {
  const { userId } = req.params;

  if (!users.has(userId)) {
    return res.status(404).send('Not Found');
  }

  res.send(`Put user by Id route: ${userId}`);
});

app.delete('/users/:userId', basicAuth, (req, res) => {
  const { userId } = req.params;

  if (!users.has(userId)) {
    return res.status(404).send('Not Found');
  }

  res.status(204).send();
});

// Articles routes
app.get('/articles', (req, res) => {
  res.render('articles/articles.ejs', {
    articles: Array.from(articles),
  });
});

app.post('/articles', checkArticlePermission, validateArticle, (req, res) => {
  res.status(201).send('Post articles route');
});

app.get('/articles/:articleId', (req, res) => {
  const { articleId } = req.params;

  if (!articles.has(articleId)) {
    return res.status(404).send('Not Found');
  }

  res.render('articles/article.ejs', { articleId });
});

app.put('/articles/:articleId', checkArticlePermission, validateArticle, (req, res) => {
  const { articleId } = req.params;

  if (!articles.has(articleId)) {
    return res.status(404).send('Not Found');
  }

  res.send(`Put article by Id route: ${articleId}`);
});

app.delete('/articles/:articleId', checkArticlePermission, (req, res) => {
  const { articleId } = req.params;

  if (!articles.has(articleId)) {
    return res.status(404).send('Not Found');
  }

  res.status(204).send();
});

// 404 handler
app.use((req, res) => {
  res.status(404).send('Not Found');
});

// Error handler
app.use(errorHandler);

// Server start
const server = app.listen(3000, () => {
  console.log('Server running on port 3000');
});

export { server, app };