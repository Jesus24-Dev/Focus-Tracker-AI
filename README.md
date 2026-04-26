# 🧠 Focus Tracker AI – Webhook Processing Service  
  
A production-oriented webhook microservice designed to receive, validate, process, and persist focus session events.  
  
This project simulates a real-world automation system where external applications send productivity data that is securely validated and processed.  
  
---  
  
## 🚀 Features  
  
- 🔐 HMAC-SHA256 webhook signature validation  
- ⚙️ Layered architecture (Controller → Service → Repository)  
- 💾 SQLite persistence (events + webhook logs)  
- 🧾 Structured logging with Winston  
- 🌐 External API integration (resilient to failures)  
- 🛡️ Error handling and traceability  
- 🧪 Manual webhook simulation via Postman  
  
---  
  
## 🛠 Tech Stack  
  
- **TypeScript**  
- **Node.js**  
- **Express**  
- **SQLite**  
- **Winston** (logging)  
- **Morgan** (HTTP logging)  
  
---  
  
## 📁 Project Structure  
  
```text  
focus-tracker-ai/  
│  
├── src/  
│ ├── config/  
│ │ ├── logger.ts  
│ │ └── sqlite.ts  
│ │  
│ ├── controllers/  
│ │ └── webhook.controller.ts  
│ │  
│ ├── middlewares/  
│ │ └── signature.middleware.ts  
│ │  
│ ├── repositories/  
│ │ ├── focus.repository.ts  
│ │ └── webhookLog.repository.ts  
│ │  
│ ├── routes/  
│ │ └── webhook.routes.ts  
│ │  
│ ├── services/  
│ │ └── webhook.service.ts  
│ │  
│ ├── types/  
│ │ └── *.ts  
│ │  
│ ├── utils/  
│ │ ├── api-call.ts  
│ │ ├── crypto.ts  
│ │ └── logger.ts  
│ │  
│ ├── database/  
│ │ └── focus.db  
│ │  
│ ├── app.ts  
│ └── index.ts  
│  
├── generate-signature.js  
├── .env  
├── .env.example  
├── package.json  
├── tsconfig.json  
└── README.md
```

---
## ⚙️ Installation

```bash
npm install
```

---

## 🧪 Development

Run the project in development mode:

```bash
npm run dev
```


---

## 🏗 Build & Production

```bash
npm run build  
npm start
```


---

## 🔐 Webhook Security (HMAC)

This service validates incoming requests using **HMAC-SHA256 signatures**.

- The client generates a signature using a shared secret
- The server recalculates it using the raw request body
- If both match → request is trusted

---

## 🧪 Generate Signature (Testing)

Use the provided script:

```bash
node generate-signature.js
```

This will output:

- The exact payload to send
- The corresponding signature

---

## 📬 Testing with Postman

You can simulate webhook calls using Postman.

### Endpoint
```
POST /webhook/focus
```

---

### Headers

```
x-signature: <generated_signature>  
Content-Type: application/json
```

---

### Body (RAW – must match exactly)
```json
{"type":"focus.session.completed","data"}{"user":"jesus","duration":45,"app":"VSCode"}}
```


---

## ✅ Successful Response

```json
{  
  "status": "processed",  
  "category": "deep_work",  
  "message": "Focus session analyzed successfully"  
}
```

---

## ❌ Error Response

```json
{  
  "status": "error",  
  "message": "Internal server error"  
}
```

---

## 🧠 Business Logic

Focus sessions are categorized as:

|Duration|Category|
|---|---|
|≥ 30|deep_work|
|≥ 15|shallow_work|
|< 15|distraction|

---

## 💾 Database Design

### `focus_events`

Stores processed events

### `webhook_logs`

Stores:

- raw payload
- signature
- status (processed / failed)
- error messages

---

## 📊 Logging

Uses Winston for structured logging:

- Event processing
- External API calls
- Errors

---

## 🌐 External API Integration

The service calls an external API:

https://jsonplaceholder.typicode.com/posts/1

Failures are handled gracefully and **do not break webhook processing**.

---

## ⚠️ Important Notes

- The request body must be **identical** to the signed payload
- Signature validation uses the **raw body**, not parsed JSON
- External API failures are logged but do not interrupt processing

---

## 📈 Future Improvements

- Idempotency (prevent duplicate events)
- Retry system with backoff
- Queue system (e.g. BullMQ)
- Rate limiting
- Automated tests

---

## 👨‍💻 Author

Jesus24-Dev — Fullstack Developer & Automation Engineer

---

## 📄 License

MIT