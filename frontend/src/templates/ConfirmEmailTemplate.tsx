import * as React from "react";

interface ConfirmEmailTemplateProps {
	name?: string;
	verificationLink: string;
}

const ConfirmEmailTemplate: React.FC<ConfirmEmailTemplateProps> = ({
	name = "User",
	verificationLink,
}) => {
	return (
		<table
			width="100%"
			cellPadding={0}
			cellSpacing={0}
			border={0}
			style={{ backgroundColor: "#f5f5f5", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", padding: "40px 0" }}
		>
			<tr>
				<td align="center">
					<table
						width="600"
						cellPadding={0}
						cellSpacing={0}
						border={0}
						style={{ backgroundColor: "#ffffff", borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
					>
						<tr>
							<td style={{ padding: "40px", textAlign: "center" }}>
								<h1 style={{ color: "#333", marginBottom: 20 }}>Confirm Your Email</h1>
								<p style={{ color: "#555", fontSize: "16px", lineHeight: "1.5", margin: 0 }}>
									Hi {name},<br />
									Thank you for signing up! Please confirm your email address by clicking the button below.
								</p>

								<table border={0} cellPadding={0} cellSpacing={0} style={{ margin: "30px auto 0 auto" }}>
									<tr>
										<td align="center" style={{ borderRadius: 8, backgroundColor: "#4dabf7" }}>
											<a
												href={verificationLink}
												target="_blank"
												rel="noopener noreferrer"
												style={{
													display: "inline-block",
													padding: "12px 24px",
													fontSize: 16,
													color: "#ffffff",
													textDecoration: "none",
													fontWeight: 600,
												}}
											>
												Verify Email
											</a>
										</td>
									</tr>
								</table>

								<p style={{ color: "#999", fontSize: 12, marginTop: 30, lineHeight: "1.4" }}>
									If you did not create an account, you can safely ignore this email.
								</p>
							</td>
						</tr>

						<tr>
							<td style={{ backgroundColor: "#f0f0f0", padding: "12px 20px", textAlign: "center", fontSize: 12, color: "#999" }}>
								&copy; {new Date().getFullYear()} Your Company. All rights reserved.
							</td>
						</tr>
					</table>
				</td>
			</tr>
		</table>
	);
};

export default ConfirmEmailTemplate;
