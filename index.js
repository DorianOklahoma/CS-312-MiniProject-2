import express from 'express';
import bodyParser from 'body-parser';
import axios from 'axios';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = 3000;
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const blacklist = 'nsfw,racist,sexist,explicit';

app.get('/', (req, res) => {
  res.render('index.ejs');
});

app.post('/joke', async (req, res) => {
  const {category} = req.body;
  const url = `https://v2.jokeapi.dev/joke/${category}?blacklistFlags=${blacklist}`;
  try {
    const response = await axios.get(url);
    const joke = response.data;

    if (joke.error) {
      res.render('error', {message: "Failed to get joke."});
    } else {
      res.render('joke', {joke: joke});
    }
  } catch (error) {
    res.render('error', {message: "Failed to get joke"});
  }
});

app.listen(PORT, () => {
  console.log(`Server running at localhost:${PORT}`);
});
