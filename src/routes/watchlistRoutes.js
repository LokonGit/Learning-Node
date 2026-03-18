import express from 'express';
import { addToWatchlist, removeFromWatchlist, updateWatchlistItem } from '../controllers/watchlistController.js';
import {validateRequest} from '../middleware/validateRequest.js';
import { addToWatchlistSchema } from '../validators/watchlistValidators.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = express.Router();

router.use(authMiddleware); // Apply authentication middleware to all routes in this router authMiddleware
router.post ('/', validateRequest(addToWatchlistSchema), addToWatchlist);
router.delete ('/:id', removeFromWatchlist);
router.put ('/:id', updateWatchlistItem);
export default router;