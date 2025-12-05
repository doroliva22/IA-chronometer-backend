// src/time.model.ts
import mongoose, { Schema, Document } from "mongoose";

interface ITime extends Document {
    lapTime: number;
    createdAt: Date;
}

const TimeSchema: Schema = new Schema({
    lapTime: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model<ITime>("Time", TimeSchema);
