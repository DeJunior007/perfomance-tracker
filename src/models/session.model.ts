import { Schema, model } from "mongoose";

const SessionSchema = new Schema(
  {
    clientId: { type: String, required: true },
    occurredAt: { type: Date, required: true }, 
    date: { type: Date, required: true },       
    type: { type: String, required: true },
    load: { type: Number, required: true },
    rpe: { type: Number, required: true },
    notes: String,
    deletedAt: { type: Date, default: null }
  },
  {
    timestamps: true
  }
);


export const Session = model("Session", SessionSchema);
