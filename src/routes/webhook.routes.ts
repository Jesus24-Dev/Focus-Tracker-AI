import {Router} from "express";
import { handleWebhook } from "../controllers/webhook.controller.js";
import { validateSignature } from "../middlewares/signature.middleware.js";

const router = Router();

router.post('/webhook/focus', validateSignature, handleWebhook);

export default router;