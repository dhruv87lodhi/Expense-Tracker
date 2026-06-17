import { getIncomeOverview } from "../controllers/incomeController.js";
import express from 'express';

const router = express.Router();

router.get('/', getIncomeOverview);

export default router;