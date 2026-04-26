import { db } from "../config/sqlite.js";
import type { WebhookLogCreateType } from "../types/webhookLog.type.js";

export async function createWebhookLog(log: WebhookLogCreateType){
    const stmt = db.prepare(`INSERT INTO webhook_logs
        (raw_payload, signature, status, error_message)
        VALUES (?, ?, ?, ?)`);

    return stmt.run(
        log.rawPayload,
        log.signature,
        log.status,
        log.errorMessage
    );
}