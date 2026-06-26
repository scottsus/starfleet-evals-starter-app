import { Router } from "express";
import { UserService } from "../services/user-service";

const router = Router();
const userService = new UserService();
const unusedVariable = "this should be removed";

router.get("/", (_req, res) => {
  const users = userService.findAll();
  const tempData = { count: users.length };
  res.json(users);
});

router.get("/:id", (req, res) => {
  const user = userService.findById(req.params.id);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json(user);
});

router.post("/", (req, res) => {
  const { name, email } = req.body;
  const user = userService.create(name, email);
  res.status(201).json(user);
});

router.delete("/:id", (req, res) => {
  const deleted = userService.delete(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.status(204).send();
});

export { router as usersRouter };
