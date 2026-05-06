import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const SECRET = process.env.SECRET_KEY || 'your_signature_secret';

const payload = JSON.stringify({
  type: "focus.session.completed",
  data: {
    user: "jesus",
    duration: 45,
    app: "VSCode"
  }
});

const signature = crypto
  .createHmac('sha256', SECRET)
  .update(payload)
  .digest('hex');

console.log('Payload:', payload);
console.log('Signature:', signature);