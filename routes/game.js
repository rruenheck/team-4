import { Router } from "express";
import { requireLogin } from "../middleware/requireLogin.js";
import { showGame, clickPet, buyItem, wieldItem } from "../controller/game.js";

const router = Router();

router.get("/game", requireLogin, showGame);
router.post("/game/click", requireLogin, clickPet);
router.post("/game/buy/:itemId", requireLogin, buyItem);
router.post("/game/wield/:itemId", requireLogin, wieldItem);

export default router;
