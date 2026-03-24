import { Router } from "express";
import { list, create, update, remove } from "../controllers/task.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();

router.post("/", protect, create);
router.get("/", protect, list);
router.put("/", protect, update);
router.delete("/", protect, remove);


export default router;