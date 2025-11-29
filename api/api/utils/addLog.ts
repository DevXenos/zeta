import { Request } from "firebase-functions/https";
import { db } from "../config/db";
import * as logger from "firebase-functions/logger";

interface LogData {
	message: string;
	timestamp: number;
	path: string;
	method: string;
	query: Record<string, any>;
	body: any;
}

export const addLog = async (request: Request, message: string): Promise<void> => {
	const data: LogData = {
		message,
		timestamp: Date.now(),
		path: request.path,
		method: request.method,
		query: request.query,
		body: request.body,
	};
	
	await db.collection("logs").add(data);
	logger.info("Log added:", JSON.stringify(data, null, 2));
};
