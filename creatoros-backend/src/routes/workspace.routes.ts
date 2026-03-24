import { Router } from "express";

import  {create, getMyWorkspaces } from "../controllers/workspace.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

router.post("/", protect,create);
router.get("/", protect, getMyWorkspaces)

export default router;