import type {Request, Response} from "express";
import { processEvent } from "../services/webhook.service.js";

export async function handleWebhook(req: Request, res: Response){
    try {
        const result = await processEvent(req);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: error instanceof Error ? error.message : "unknown error"
        })
    }
}