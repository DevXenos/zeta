import { onRequest } from "firebase-functions/https";
import nodemailer from "nodemailer";

export const sendMail = onRequest( async (req, res) => {
	if (req.method !== "GET") {
		res.status(405).send("Method not allowed");
		return;
	}

	// Parse query string manually
	const url = new URL(req.url ?? "", `https://${req.headers.host}`);
	const from = url.searchParams.get("from");
	const fromName = url.searchParams.get("fromName");
	const to = url.searchParams.get("to");
	const subject = url.searchParams.get("subject");
	const text = url.searchParams.get("text");
	const html = url.searchParams.get("html");
	const replyTo = url.searchParams.get("replyTo");

	if (!to || !subject || !text) {
		res.status(400).send("Missing required query parameters: to, subject, text");
		return;
	}

	const config = {
		user: "justinegonzales1219@gmail.com",
		pass: "mdknhlwxanpbnvyq",
		name: "ZETA Community"
	}

	try {
		const transporter = nodemailer.createTransport({
			host: "smtp.gmail.com",
			port: 587,
			secure: false,
			auth: {
				user: config.user,
				pass: config.pass
			}
		});

		let fromStr: string = config.user;

		if (from && fromName) {
			fromStr = `"${fromName}" <${from}>`;
		} else if (from) {
			fromStr = from;
		}

		const info = await transporter.sendMail({
			from: fromStr,
			to,
			subject,
			text,
			html: html || `<p>${text}</p>`,
			replyTo: replyTo || from || config.user
		});

		res.json({
			message: `Email sent successfully to '${to}'`,
			info
		})
	} catch (e) {
		res.status(424).json({
			message: "Email failed to sent",
		})
	}
});
