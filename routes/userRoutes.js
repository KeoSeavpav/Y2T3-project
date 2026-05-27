import express from 'express';

import {
    createUser,
    getTableData
} from '../controllers/userController.js';

const router = express.Router();

router.get('/:table', getTableData);

router.post('/', createUser);

export default router;