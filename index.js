import express from "express";
import cors from "cors";

const app = express();

const PORT = process.env.PORT || 3000;

const API_KEY = process.env.API_KEY;

const allowedOrigins = [
  "https://jerk-city-film-app.vercel.app",
  "http://localhost:5173",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (allowedOrigins.includes(origin)) {
        callback(null, true); // allow
      } else {
        callback(new Error("Not allowed by CORS")); // block
      }
    },
  }),
);

app.use(express.json());

let books = [
  { id: 1, title: "The Hobbit", author: "Tolkien" },
  { id: 2, title: "1984", author: "Orwell" },
];
let nextId = 3;

let users = [
  { id: 1, username: "user1", password: "password1" },
  { id: 2, username: "user2", password: "password2" },
  { id: 3, username: "user3", password: "password3" },
];
let nextUserId = 4;

/* 
=======================
    REQUIRE API KEY
=======================
*/
function requireApiKey(req, res, next) {
  const key = req.headers["x-api-key"];

  if (!key) {
    return res.status(401).json({ error: "No API key provided" });
  }

  if (key !== API_KEY) {
    return res.status(403).json({ error: "Invalid API key" });
  }

  next();
}

/* 
=======================
    REGISTER USER
=======================
*/
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ error: "Username and password are required" });
  }

  if (users.includes(username)) {
    return res.status(400).json({ error: "Username already exists" });
  }

  const newUser = { id: nextUserId++, username, password };
  users.push(newUser);
  return res.status(201).json(newUser);
});

/* 
=======================
      GET BOOKS
=======================
*/

app.get("/books", (req, res) => {
  res.json(books);
});

/* 
=======================
    GET BOOK BY ID
=======================
*/

app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Not found" });
  res.json(book);
});

/* 
=======================
      CREATE BOOK
=======================
*/

app.post("/books", (req, res) => {
  const { title, author } = req.body;
  const newBook = { id: nextId++, title, author };
  books.push(newBook);
  res.status(201).json(newBook);
});

/* 
=======================
   UPDATE BOOK BY ID
=======================
*/

app.put("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Not found" });
  book.title = req.body.title ?? book.title;
  book.author = req.body.author ?? book.author;
  res.json(book);
});

/* 
=======================
     DELETE BOOK
=======================
*/
app.delete("/books/:id", (req, res) => {
  books = books.filter((b) => b.id !== Number(req.params.id));
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
