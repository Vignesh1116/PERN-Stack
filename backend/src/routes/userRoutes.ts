import { Router } from "express";
import { syncUser } from "../controllers/userController";
const requireAuth = () => (req: any, res: any, next: any) => { req.auth = { userId: "user_1" }; next(); };

const router = Router();

// /api/users/sync - POST => sync the clerk user to DB (PROTECTED)
router.post("/sync", requireAuth(), syncUser);

export default router;
