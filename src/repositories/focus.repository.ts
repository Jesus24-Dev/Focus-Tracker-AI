import {db} from "../config/sqlite.js";
import type { FocusEventCreateType } from "../types/focus-event.type.js";

export async function createFocusEvent(data: FocusEventCreateType){
    const stmt = db.prepare(`INSERT INTO focus_events 
        (event_type, user, duration, app, category)
        VALUES (?, ?, ?, ?, ?)`);

    return stmt.run(
        data.eventType,
        data.user,
        data.duration,
        data.app,
        data.category
    );
}