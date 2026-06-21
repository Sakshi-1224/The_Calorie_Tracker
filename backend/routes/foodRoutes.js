import express from 'express';
import { getLogs, addLog, deleteLog } from '../controllers/foodController.js';

const router = express.Router();

router.get('/', getLogs);
router.post('/', addLog);
router.delete('/:id', deleteLog);

export default router;