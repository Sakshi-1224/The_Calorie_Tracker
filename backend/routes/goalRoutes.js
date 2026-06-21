import express from 'express';
import { getGoal, updateGoal } from '../controllers/goalController.js';

const router = express.Router();

router.get('/', getGoal);
router.put('/', updateGoal);

export default router;