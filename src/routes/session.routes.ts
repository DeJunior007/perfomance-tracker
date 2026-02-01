import { Router } from 'express';
import { createSession } from '../controllers/create-session.controller';
import { syncSessions } from '../controllers/sync-session.controller';

const router = Router();

router.post('/', createSession);
router.post('/sync', syncSessions);

export default router;
