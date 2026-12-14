import { Router } from "express";
import { requireLogin } from "../middleware/requireLogin.js";
import {
  showGame,
  clickPet,
} from "../controller/game.js";

const router = Router();

router.get("/game", requireLogin, showGame);
router.post("/game/click", requireLogin, clickPet);

export default router;