import { Router, Request, Response } from "express";
import { products } from "../data/products.js";

const router = Router();

// GET /products - return all products
router.get("/", async (_req: Request, res: Response) => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  res.json(products);
});

// GET a product by a slug
router.get("/:slug", async (req: Request, res: Response) => {
  const { slug } = req.params;
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const product = products.find((product) => product.slug === slug);
  return res.json(product);
});

// POST /products - create a new product
router.post("/", (req: Request, res: Response) => {
  const { name, price, inventory } = req.body;
  if (!name || price === undefined || inventory === undefined) {
    return res
      .status(400)
      .json({ error: "name, price and inventory are required" });
  }

  const slug = String(name)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");

  const newProduct = {
    id: `p${Date.now()}`,
    name: String(name),
    slug,
    price: Number(price),
    inventory: Number(inventory),
  };

  products.push(newProduct);
  return res.status(201).json(newProduct);
});

// PUT /products/:id - replace a product entirely
router.put("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, price, inventory } = req.body;

  if (!name || price === undefined || inventory === undefined) {
    return res
      .status(400)
      .json({ error: "name, price and inventory are required" });
  }

  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ error: "Product not found" });

  const slug = String(name)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");

  const updated = {
    id,
    name: String(name),
    slug,
    price: Number(price),
    inventory: Number(inventory),
  };
  products[idx] = updated;
  return res.json(updated);
});

// PATCH /products/:id - partial update
router.patch("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const body = req.body;

  const product = products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ error: "Product not found" });

  if (body.name !== undefined) {
    product.name = String(body.name);
    product.slug = String(body.name)
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");
  }
  if (body.price !== undefined) product.price = Number(body.price);
  if (body.inventory !== undefined) product.inventory = Number(body.inventory);

  return res.json(product);
});

// DELETE /products/:id - remove product
router.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ error: "Product not found" });

  const [deleted] = products.splice(idx, 1);
  return res.json(deleted);
});

export default router;
