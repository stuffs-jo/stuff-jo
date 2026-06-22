import { Router } from "express";

const router = Router();

const sessions = new Map<string, number>();
const WINDOW_MS = 3 * 60 * 1000;

function cleanup() {
  const now = Date.now();
  for (const [id, ts] of sessions) {
    if (now - ts > WINDOW_MS) sessions.delete(id);
  }
}

router.get("/visitors", (_req, res) => {
  cleanup();
  res.json({ count: Math.max(sessions.size, 1) });
});

router.post("/visitors/ping", (req, res) => {
  const { sessionId } = req.body as { sessionId?: string };
  if (!sessionId) {
    res.status(400).json({ error: "sessionId required" });
    return;
  }
  sessions.set(sessionId, Date.now());
  cleanup();
  res.json({ count: Math.max(sessions.size, 1) });
});

router.delete("/visitors/:sessionId", (req, res) => {
  sessions.delete(req.params.sessionId);
  res.json({ count: Math.max(sessions.size, 1) });
});

export default router;
