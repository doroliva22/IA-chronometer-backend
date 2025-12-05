// src/time.routes.ts
import express from "express";
import { addTimes, addBatchTimes, getTimes } from "./time.controller.ts";

const router = express.Router();

router.get("/", getTimes);
router.post("/", addTimes);
router.post("/batch", addBatchTimes);

export default router;
