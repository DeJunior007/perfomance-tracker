import { Request, Response } from 'express';
import { Session } from '../models/session.model';
import { createSessionSchema } from '../schemas/session.schema';

export async function createSession(req: Request, res: Response) {
  const parsed = createSessionSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: 'Invalid payload',
      details: parsed.error.flatten()
    });
  }

  const session = await Session.create({
    ...parsed.data,
    occurredAt: new Date(parsed.data.occurredAt),
    date: new Date(parsed.data.date)
  });

  return res.status(201).json(session);
}
