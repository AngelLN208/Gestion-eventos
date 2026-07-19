import { Router } from "express";

import {
  deleteEvent,
  getEvent,
  getEvents,
  postEvent,
  putEvent
} from "../controllers/event.controller.js";

const router = Router();

// GET /api/eventos
router.get("/", getEvents);

// GET /api/eventos/:id
router.get("/:id", getEvent);

// POST /api/eventos
router.post("/", postEvent);

// PUT /api/eventos/:id
router.put("/:id", putEvent);

// DELETE /api/eventos/:id
router.delete("/:id", deleteEvent);

export default router;