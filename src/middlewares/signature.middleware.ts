import type { Request, Response, NextFunction } from "express"
import { compareSignature } from '../utils/crypto.js';

const validateSignature = (req: Request, res: Response, next: NextFunction) => {
    const signature = req.headers['x-signature'];

    if (!signature || Array.isArray(signature)) {
        return res.status(400).json({ error: 'Invalid or missing signature' });
    }

    if(!req.rawBody){
        return res.status(400).json({ error: 'Invalid or missing body' });
    }

    const isValid = compareSignature(signature, req.rawBody);

    if (!isValid) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    next();
};


export {validateSignature}