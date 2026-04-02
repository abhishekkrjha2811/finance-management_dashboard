import { Router } from "express";
import { getSummary } from "../controllers/dashboardController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get(
  "/summary",
  protect,
  authorize("analyst", "admin"),
  getSummary
);

export default router;
