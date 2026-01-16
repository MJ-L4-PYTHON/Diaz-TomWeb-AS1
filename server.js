const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'super-secret-bakemate-key',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 1000 * 60 * 60 } 
}));


app.use(express.static(path.join(__dirname)));


const users = {};


function getUser(req) {
  const username = req.session.username || 'guest';
  if (!users[username]) {
    users[username] = { saved: [] };
  }
  return { username, data: users[username] };
}


app.post('/login', (req, res) => {
  const { username } = req.body;
  if (!username) {
    return res.status(400).json({ error: 'Username required' });
  }
  req.session.username = username;
  res.json({ ok: true, username });
});

app.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ ok: true });
  });
});


app.get('/api/saved', (req, res) => {
  const { data } = getUser(req);
  res.json(data.saved);
});


app.post('/api/saved', (req, res) => {
  const { data } = getUser(req);
  const recipe = req.body; 

  if (!recipe || !recipe.id) {
    return res.status(400).json({ error: 'Recipe id required' });
  }

  const exists = data.saved.some(r => r.id === recipe.id);
  if (!exists) {
    data.saved.push(recipe);
  }
  res.json({ ok: true, saved: data.saved });
});


app.delete('/api/saved/:id', (req, res) => {
  const { data } = getUser(req);
  const id = req.params.id;
  data.saved = data.saved.filter(r => r.id !== id);
  res.json({ ok: true, saved: data.saved });
});

app.get('/whoami', (req, res) => {
  const username = req.session.username || 'guest';
  res.json({ username });
});


app.listen(PORT, () => {
  console.log(`BakeMate server running at http://localhost:${PORT}`);
});
