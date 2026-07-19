import { Router } from "express";

import {
  getParticipant,
  getParticipants,
  postParticipant,
  putParticipant
} from "../controllers/participant.controller.js";

// mergeParams permite acceder al eventoId definido en app.js.
const router = Router({ mergeParams: true });

router.get("/", getParticipants);
router.post("/", postParticipant);
router.get("/:participanteId", getParticipant);
router.put("/:participanteId", putParticipant);

export default router;
