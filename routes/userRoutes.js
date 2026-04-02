import { Router } from "express";
import { createUser, getUsers, updateUser } from "../controllers/userController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect, authorize("admin"));

router.post("/", createUser);
router.get("/", getUsers);
router.patch("/:id", updateUser);

export default router;
