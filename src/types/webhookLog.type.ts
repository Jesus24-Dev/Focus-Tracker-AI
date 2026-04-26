export interface WebhookLogCreateType {
    rawPayload: string;
    signature: string;
    status: string;
    errorMessage: string | null;
}