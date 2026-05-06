import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const SECRET = process.env.SECRET_KEY || 'your_signature_secret'


export function generateSignature(payload: string): string {
    return crypto
        .createHmac('sha256', SECRET)
        .update(payload)
        .digest('hex');
}

export function compareSignature(received: string, payload: string): boolean {
    const expected = generateSignature(payload);

    const receivedBuffer = Buffer.from(received, 'hex');
    const expectedBuffer = Buffer.from(expected, 'hex');

    console.log(`Uno: ${received}`);
    console.log(`Dos: ${expected}`)

    if (receivedBuffer.length !== expectedBuffer.length) {
        return false;
    }

    return crypto.timingSafeEqual(receivedBuffer, expectedBuffer);
}