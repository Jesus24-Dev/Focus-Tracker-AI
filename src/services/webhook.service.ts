import { type Request } from "express";
import { logger } from "../utils/logger.js";
import type { RequestType } from "../types/request.type.js";
import { createFocusEvent } from "../repositories/focus.repository.js";
import { createWebhookLog } from "../repositories/webhookLog.repository.js";
import { callExternalApi } from "../utils/api-call.js";
import type { ResponseType } from "../types/response.type.js";



export async function processEvent(req: Request<{}, {}, RequestType>): Promise<ResponseType> {
    const payload = req.body;
    const rawBody = req.rawBody || "";
    const signature = !Array.isArray(req.headers['x-signature'])
            ? req.headers['x-signature'] || ""
            : "";

    try {

        validatePayload(payload);

        const category = classify(payload);
        const event = await createFocusEvent({
            eventType: payload.type, 
            user: payload.data.user, 
            duration: payload.data.duration, 
            app: payload.data.app, 
            category: category
        });

        logger.info("Event stored", { eventId: event.lastInsertRowid });

        let externalData = null;

        try {
            externalData = await callExternalApi();
            logger.info("External API success", {externalData});
        } catch (err) {
            logger.warn("External API failed", {err});
        }

        await createWebhookLog({
            rawPayload: rawBody ,
            signature,
            status: "processed",
            errorMessage: null
        });

        return {
            status: "processed",
            category: category,
            message: "Focus session analyzed successfully"
        }

    } catch (error){
        const rawPayload = rawBody || "";
        const sign = !Array.isArray(signature) ? signature : "";
        await createWebhookLog({
            rawPayload,
            signature: sign || "",
            status: "failed",
            errorMessage: error instanceof Error ? error.message : "unknown error"
        });

        logger.error("Error processing webhook", { error });
        throw error;
    }

    

}

function classify(body: RequestType){
    const duration = body.data.duration;

    if (duration >= 30) return "deep_work";
    if (duration >= 15) return "shallow_work";
    return "distraction";
}

function validatePayload(payload: RequestType) {
  if (!payload?.type) {
    throw new Error("Missing event type");
  }

  if (!payload?.data) {
    throw new Error("Missing data object");
  }

  if (typeof payload.data.user !== "string") {
    throw new Error("Invalid user");
  }

  if (typeof payload.data.duration !== "number") {
    throw new Error("Invalid duration");
  }

  if (typeof payload.data.app !== "string") {
    throw new Error("Invalid app");
  }
}