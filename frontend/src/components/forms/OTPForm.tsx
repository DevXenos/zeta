import { AuthFormType } from "@/types/AuthTypes";
import { Box, Stack, Typography, Button, InputBase, Link, useTheme } from "@mui/material";
import * as React from "react";
import { toast } from "sonner";

const OTPForm: AuthFormType = () => {
	const theme = useTheme();
	const [values, setValues] = React.useState(["", "", "", "", "", ""]);
	const refs = React.useRef<(HTMLInputElement | null)[]>([]);
	const [resendTimer, setResendTimer] = React.useState(60); // countdown for resend
	const [otpExpiry, setOtpExpiry] = React.useState(300); // OTP validity in seconds (5 min)
	const [error, setError] = React.useState("");

	// Countdown timer for resend button
	React.useEffect(() => {
		if (resendTimer <= 0) return;
		const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
		return () => clearTimeout(timer);
	}, [resendTimer]);

	// Countdown timer for OTP expiry
	React.useEffect(() => {
		if (otpExpiry <= 0) return;
		const timer = setTimeout(() => setOtpExpiry(otpExpiry - 1), 1000);
		return () => clearTimeout(timer);
	}, [otpExpiry]);

	const formatTime = (seconds: number) => {
		const min = Math.floor(seconds / 60).toString().padStart(2, "0");
		const sec = (seconds % 60).toString().padStart(2, "0");
		return `${min}:${sec}`;
	};

	const handleChange = (index: number, v: string) => {
		if (!/^[0-9]?$/.test(v)) return;

		const newValues = [...values];
		newValues[index] = v;
		setValues(newValues);

		if (v && index < values.length - 1) {
			refs.current[index + 1]?.focus();
		}

		if (newValues.every((n) => n !== "")) {
			const otp = newValues.join("");
			if (otp === "123456") {
				toast.success("OTP Verified!");
				setError("");
			} else {
				toast.error("Invalid OTP!");
				setError("The OTP entered is incorrect. Please try again.");
			}
		}
	};

	const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
		if (e.key === "Backspace" && !values[index] && index > 0) {
			refs.current[index - 1]?.focus();
		}
	};

	const handleResend = () => {
		setResendTimer(60); // restart countdown
		setOtpExpiry(300); // reset OTP expiry
		toast.success("OTP has been resent!");
	};

	return (
		<Box
			sx={{
				p: 5,
				borderRadius: "20px",
				width: "100%",
				height: "100svh",
				display: "flex",
				flexDirection: "column",
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<Typography variant="h5" gutterBottom>
				Enter OTP
			</Typography>

			{/* Instruction */}
			<Typography
				variant="body2"
				color={theme.palette.text.secondary}
				mb={3}
			>
				We have sent a 6-digit OTP to your email. OTP expires in{" "}
				<Typography
					component="span"
					color={otpExpiry <= 0 ? "error" : theme.palette.primary.main}
					fontWeight={600}
				>
					{formatTime(otpExpiry)}
				</Typography>
				.
			</Typography>

			{/* OTP Inputs */}
			<Stack direction="row" spacing={2} justifyContent="center" mb={2}>
				{values.map((val, idx) => (
					<InputBase
						key={idx}
						inputRef={(el) => (refs.current[idx] = el)}
						value={val}
						onChange={(e) => handleChange(idx, e.target.value)}
						onKeyDown={(e) => handleKeyDown(idx, e)}
						inputProps={{
							maxLength: 1,
							style: {
								textAlign: "center",
								fontSize: "2.5rem",
								fontWeight: 600,
								color: theme.palette.text.primary,
								width: 45,
							},
						}}
						sx={{
							borderRadius: "16px",
							border: `2px solid ${theme.palette.grey[500]}`,
							backgroundColor: theme.palette.background.paper,
							backdropFilter: "blur(4px)",
							boxShadow: `0 0 10px rgba(0,0,0,0.2)`,
							padding: "12px 10px",
							transition: "0.25s ease",
							"&:hover": {
								borderColor: theme.palette.primary.light,
								boxShadow: `0 0 15px ${theme.palette.primary.light}33`,
							},
							"&.Mui-focused": {
								borderColor: theme.palette.primary.main,
								boxShadow: `0 0 20px ${theme.palette.primary.main}66, inset 0 0 10px ${theme.palette.primary.main}33`,
								backgroundColor: theme.palette.action.hover,
							},
						}}
					/>
				))}
			</Stack>

			{/* Error */}
			{error && (
				<Typography variant="body2" color="error" align="center" mb={2}>
					{error}
				</Typography>
			)}

			{/* Resend button */}
			<Button
				variant="contained"
				color="primary"
				fullWidth
				onClick={handleResend}
				disabled={resendTimer > 0}
				sx={{
					mb: 1,
					maxWidth: 300,
				}}
			>
				{resendTimer > 0
					? `Resend OTP in ${resendTimer}s`
					: "Resend OTP"}
			</Button>

			{/* Change Email Link */}
			<Link
				component="button"
				variant="body2"
				onClick={() => toast("Change email clicked")}
				sx={{ mt: 1, display: "block" }}
			>
				Change email
			</Link>
		</Box>
	);
};

export default OTPForm;
