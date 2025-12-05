// src/time.controller.ts
import type { Request, Response } from "express";
import Time from "./time.model.ts";

export const addTimes = async (req: Request, res: Response) => {
    try {
        const { lapTime } = req.body;
        const timeNumber = Number(lapTime);
        if (isNaN(timeNumber)) return res.status(400).json({ message: "Invalid time" });

        const timeDoc = new Time({ lapTime: timeNumber });
        await timeDoc.save();

        res.status(201).json(timeDoc);
    } catch (err) {
        res.status(500).json({ message: (err as Error).message });
    }
};

export const addBatchTimes = async (req: Request, res: Response) => {
    try {
        const { lapTimes } = req.body;
        if (!lapTimes || !Array.isArray(lapTimes)) return res.status(400).json({ message: "Invalid time" });

        const docs = lapTimes.map((t: number) => Number(t))
            .filter((t: number) => !isNaN(t))
            .map((lapTime: number) => ({ lapTime }));

        const result = await Time.insertMany(docs);
        res.status(201).json(result);
    } catch (err) {
        res.status(500).json({ message: (err as Error).message });
    }
};

export const getTimes = async (req: Request, res: Response) => {
    try {
        const times = await Time.find().sort({ createdAt: -1 });
        res.json(times);
    } catch (err) {
        res.status(500).json({ message: (err as Error).message });
    }
};
