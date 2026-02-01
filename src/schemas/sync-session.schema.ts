import { z } from 'zod';

export const syncSessionSchema = z.object({
  clientId: z.string(),

  sessions: z.array(
    z.object({
      localId: z.string(),
      occurredAt: z.string(), 
      date: z.string(), 
      type: z.string(),
      load: z.number(),
      rpe: z.number().min(1).max(10),
      notes: z.string().optional(),
    })
  )
});