import {z} from 'zod';

export const addToWatchlistSchema = z.object({
  movieId: z.string().uuid(),
  status: z.enum(['PLANNED', 'WATCHING', 'COMPLETED', 'DROPPED' , {error: () => ({ message: 'Invalid status value' })}]).optional(),
  rating: z.coerce.number().int("Rating must be an integer").min(1).max(10).optional(),
    notes: z.string().max(500).optional(),
});