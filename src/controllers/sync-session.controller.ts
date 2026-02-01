import { Request, Response } from 'express';
import { syncSessionSchema } from '../schemas/sync-session.schema';
import { Session } from '../models/session.model';

export async function syncSessions(req: Request, res: Response) {
  const { clientId, sessions } = syncSessionSchema.parse(req.body);

  const synced: any[] = [];

  for (const session of sessions) {
   
    const updatedSession = await Session.findOneAndUpdate(
      {
        clientId,
        occurredAt: new Date(session.occurredAt)
      },
      {
        $set: {
          date: new Date(session.date),
          type: session.type,
          load: session.load,
          rpe: session.rpe,
          // Se houver notas no schema: notes: session.notes
        }
      },
      { 
        upsert: true, // Cria se não existir
        new: true,    // Retorna o documento atualizado
        setDefaultsOnInsert: true 
      }
    );

    synced.push({
      localId: session.localId,
      _id: updatedSession._id,
      status: 'synced',
      updatedAt: updatedSession.updatedAt
    });
  }

  // Agora retornamos apenas o que foi sincronizado, sem conflitos
  return res.json({ synced });
}