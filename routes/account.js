import { Router } from "express";
import {
  showAccount,
  updateAccName,
  makeAdmin,
  banUser,
  unbanUser,
} from "../controller/account.js";
import { requireLogin } from "../middleware/requireLogin.js";

const router = Router();

router.get("/account", requireLogin, showAccount);
router.post("/account/:id/name", requireLogin, updateAccName);
router.patch("/account/:id/admin", requireLogin, makeAdmin);
router.patch("/admin/users/:id/ban", requireLogin, banUser);
router.patch("/admin/users/:id/unban", requireLogin, unbanUser);

export default router;
