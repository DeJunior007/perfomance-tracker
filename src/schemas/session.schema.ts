import { z } from 'zod';

export const createSessionSchema = z.object({
  clientId: z.string(),
  occurredAt: z.string(),
  date: z.string(),
  type: z.string(),
  load: z.number(),
  rpe: z.number().min(1).max(10),
  notes: z.string().optional()
});
