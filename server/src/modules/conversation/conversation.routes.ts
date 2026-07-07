import { Router } from "express";
import { authMiddleware } from "../../shared/middlewares/auth.middleware.js";
import { runAgent } from "./conversation.agent.js";
import { Conversation } from "./conversation.model.js";

const router = Router();
router.use(authMiddleware);
router.post("/chat", async (req, res) => {
  const userId = (req as any).user._id;
  if (!userId) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }
  const output = await runAgent(userId, req.body.message);
  res.json({ output });
});

router.get("/", async (req, res) => {
  const userId = (req as any).user._id;
  if (!userId) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }
  const convos = await Conversation.find({ sessionId: userId });
  res.json(convos);
});

export default router;
