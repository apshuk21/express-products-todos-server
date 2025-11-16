import { Router, Request, Response } from "express";
import { todos } from "../data/todos.js";

const router = Router();

// GET /todos - return all todos
router.get("/", async (_req: Request, res: Response) => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  res.json(todos);
});

// GET a todo by a slug
router.get("/:slug", async (req: Request, res: Response) => {
  const { slug } = req.params;
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const todo = todos.find((todo) => todo.slug === slug);
  return res.json(todo);
});

// POST /todos - create a new todo
router.post("/", (req: Request, res: Response) => {
  const { text, completed, userId } = req.body;
  if (!text || !userId) {
    return res.status(400).json({ error: "text and userId are required" });
  }

  const slug = String(text)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");

  const newTodo = {
    id: `t${Date.now()}`,
    text: String(text),
    slug,
    completed: Boolean(completed),
    userId: String(userId),
  };

  todos.push(newTodo);
  return res.status(201).json(newTodo);
});

// PUT /todos/:id - replace a todo entirely
router.put("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const { text, completed, userId } = req.body;

  if (!text || completed === undefined || !userId) {
    return res
      .status(400)
      .json({ error: "text, completed and userId are required" });
  }

  const idx = todos.findIndex((t) => t.id === id);
  if (idx === -1) return res.status(404).json({ error: "Todo not found" });

  const slug = String(text)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");

  const updated = {
    id,
    text: String(text),
    slug,
    completed: Boolean(completed),
    userId: String(userId),
  };
  todos[idx] = updated;
  return res.json(updated);
});

// PATCH /todos/:id - partial update
router.patch("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const body = req.body;

  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });

  if (body.text !== undefined) {
    todo.text = String(body.text);
    todo.slug = String(body.text)
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");
  }
  if (body.completed !== undefined) todo.completed = Boolean(body.completed);
  if (body.userId !== undefined) todo.userId = String(body.userId);

  return res.json(todo);
});

// DELETE /todos/:id - remove todo
router.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const idx = todos.findIndex((t) => t.id === id);
  if (idx === -1) return res.status(404).json({ error: "Todo not found" });

  const [deleted] = todos.splice(idx, 1);
  return res.json(deleted);
});

export default router;
