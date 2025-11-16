import express, { Request, Response } from "express";
import cors from "cors";
import * as dotenv from "dotenv";

import productsRouter from "./routes/products.js";
import todosRouter from "./routes/todos.js";

dotenv.config();

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());
app.use(express.json());

app.use("/products", productsRouter);
app.use("/todos", todosRouter);

app.get("/", (_req: Request, res: Response) => {
  res.json({ ok: true, message: "Server is running" });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

export default app;
