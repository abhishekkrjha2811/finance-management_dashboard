import { Router } from "express";
import {
  createRecord,
  deleteRecord,
  getRecords,
  updateRecord,
} from "../controllers/recordController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import {
  validatePagination,
  validateRecordPayload,
} from "../middleware/validateMiddleware.js";

const router = Router();

router.use(protect);

router.get("/", authorize("viewer", "analyst", "admin"), validatePagination, getRecords);
router.post("/", authorize("admin"), validateRecordPayload, createRecord);
router.patch("/:id", authorize("admin"), updateRecord);
router.delete("/:id", authorize("admin"), deleteRecord);

export default router;
