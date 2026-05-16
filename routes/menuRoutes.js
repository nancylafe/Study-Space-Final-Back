import { Router } from 'express';
import { getAllmenu, createMenu, deleteMenu } from '../controllers/menuController.js';
import fileUpload from '../utils/multer.js';

const router = Router();

router.get('/', getAllmenu);
router.post('/',fileUpload().single('image'),createMenu);
router.delete('/:id', deleteMenu);

export default router;