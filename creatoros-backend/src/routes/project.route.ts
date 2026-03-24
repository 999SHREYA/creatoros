import { Router } from "express";
import { list, create } from "../controllers/project.controller";
import { protect } from "../middleware/auth.middleware";
import { checkWorkspaceAccess } from "../middleware/workspace.middleware";

const router = Router();
router.post("/", protect, checkWorkspaceAccess, create);
router.get("/:workspaceId", protect,checkWorkspaceAccess, list);

export default router;