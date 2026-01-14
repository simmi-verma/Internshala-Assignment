const router = require("express").Router();
const Task = require("../models/Task");
const { auth } = require("../middleware/auth");

router.post("/", auth(), async (req, res) => {
  const task = await Task.create({ ...req.body, userId: req.user.id });
  res.json(task);
});

router.get("/", auth(), async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
});

router.delete("/:id", auth(["admin"]), async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
