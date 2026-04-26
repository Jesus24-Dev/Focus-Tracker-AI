import express from 'express';
import type {Request, Response} from "express"
import type { Buffer } from 'node:buffer';
import webhookRoutes from "./routes/webhook.routes.js"
import morgan from 'morgan';

const app = express();

app.use(morgan("dev"));
app.use(express.json({
    verify: (req: Request, res: Response, buf: Buffer) => {
        req.rawBody = buf.toString();
    }
}));

app.use(webhookRoutes);

export default app;

