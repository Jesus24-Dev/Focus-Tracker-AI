import express from 'express';
import type {Request, Response} from "express"
import type { Buffer } from 'node:buffer';
import morgan from 'morgan';

const app = express();

app.use(morgan("dev"));
app.use(express.json({
    verify: (req: Request, res: Response, buf: Buffer) => {
        req.rawBody = buf.toString();
    }
}));

app.get('/test', (req, res) => {
    res.send("Test route works correctly!");
});

export default app;

