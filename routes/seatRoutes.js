import { Router } from 'express';
import { getAllSeats, getSeatById, createSeat, updateSeat, deleteSeat } from '../controllers/seatController.js';

const router = Router();

router.get('/', getAllSeats);
router.get('/:id', getSeatById);
router.post('/', createSeat);
router.put('/:id', updateSeat);
router.delete('/:id', deleteSeat);

export default router;