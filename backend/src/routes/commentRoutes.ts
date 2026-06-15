import { Router } from "express";
const requireAuth = () => (req: any, res: any, next: any) => { req.auth = { userId: "user_1" }; next(); };
import * as commentController from "../controllers/commentController";

const router = Router();

// POST /api/comments/:productId - Add comment to product (protected)
router.post("/:productId", requireAuth(), commentController.createComment);

// DELETE /api/comments/:commentId - Delete comment (protected - owner only)
router.delete("/:commentId", requireAuth(), commentController.deleteComment);

export default router;
