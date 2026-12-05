const express = require("express");
const app = express();
app.use(express.json());

const posts = [];
let nextId = 1;

// Create a post
app.post("/posts", (req, res) => {
  const post = {
    id: nextId++,
    title: req.body["title"],
    content: req.body["content"],
    likes: 0,
  };
  posts.push(post);
  res.status(201).json(post);
});

// Get all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// Get one post
app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

// Update a post
app.put("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  if (req.body.title !== undefined) post.title = req.body.title;
  if (req.body.content !== undefined) post.content = req.body.content;
  res.json(post);
});

// Delete a post
app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Post not found" });
  posts.splice(index, 1);
  res.status(204).end();
});

// Like a post
app.post("/posts/:id/like", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  post.likes++;
  res.json(post);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
