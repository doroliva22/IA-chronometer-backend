import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import timeRoutes from "./time.routes.ts";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/times", timeRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/cronometro")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error(err));

app.listen(3000, () => console.log("Backend running on http://localhost:3000"));
