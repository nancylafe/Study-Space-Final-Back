import { Router } from 'express';
import { createOrder,getAllOrders ,updateOrderStatus} from '../controllers/orderController.js';

const router = Router();

router.get('/', getAllOrders);
// router.get('/:id', getmenuById);
router.post('/', createOrder);
// router.delete('/:id', deleteMenu);
router.patch('/:id/status', updateOrderStatus);

export default router;