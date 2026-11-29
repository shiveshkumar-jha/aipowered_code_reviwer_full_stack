import {Router} from 'express';
import {getResponse} from '../controllers/ai.controller.js';

const router = Router();

router.post("/get-response", getResponse); //url is http://localhost:3000/api


export default router;