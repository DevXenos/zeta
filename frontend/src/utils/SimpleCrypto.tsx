import CryptoJS from "crypto-js";

const SECRET_KEY = "be9c891ec5d90c1fe870bdc85230ecfaa17b9022b0beb4aedf6e0dfbe49ad4db";

// Helper functions for URL-safe Base64
const base64UrlEncode = (str: string) =>
	str.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

const base64UrlDecode = (str: string) => {
	str = str.replace(/-/g, "+").replace(/_/g, "/");
	while (str.length % 4) str += "=";
	return str;
};

export class SimpleCrypto {
	// Encrypt any data (string, object, number, etc.)
	static encrypt<T>(data: T): string {
		const plainText = typeof data === "string" ? data : JSON.stringify(data);
		const encrypted = CryptoJS.AES.encrypt(plainText, SECRET_KEY).toString();
		return base64UrlEncode(encrypted); // URL-safe
	}

	// Decrypt string back to original value (JSON parsed if possible)
	static decrypt<T = string>(cipherText: string): T {
		const decoded = base64UrlDecode(cipherText);
		const bytes = CryptoJS.AES.decrypt(decoded, SECRET_KEY);
		const decrypted = bytes.toString(CryptoJS.enc.Utf8);

		try {
			return JSON.parse(decrypted) as T; // parse JSON if possible
		} catch {
			return decrypted as unknown as T; // fallback to string
		}
	}
}
