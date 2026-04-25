import crypto from 'crypto';

const SECRET = process.env.SECRET_KEY || 'super_secret_key';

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