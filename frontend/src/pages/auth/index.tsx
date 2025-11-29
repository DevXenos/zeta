import LoginForm from "@/components/forms/LoginForm";
import RegisterForm from "@/components/forms/RegisterForm";
import { AuthParams } from "@/types/AuthTypes";
import { createStyles } from "@/utils/createStyles";
import { Box } from "@mui/material";
import * as React from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence, Transition } from "framer-motion";
import OTPForm from "@/components/forms/OTPForm";

const AuthPage: React.FC = () => {
	const { mode } = useParams<AuthParams>();

	const tweenTransition: Transition = {
		type: "tween",
		duration: 0.5,
		ease: "easeOut",
	};

	const slideFromLeft = {
		initial: { opacity: 0, x: -80 },
		animate: { opacity: 1, x: 0 },
		exit: { opacity: 0, x: -80 },
		transition: tweenTransition,
	};

	const slideFromRight = {
		initial: { opacity: 0, x: 80 },
		animate: { opacity: 1, x: 0 },
		exit: { opacity: 0, x: 80 },
		transition: tweenTransition,
	};

	return (
		<Box sx={styles.container}>
			<Box sx={styles.content}>
				<AnimatePresence mode="wait">
					{/* REGISTER */}
					{mode === "register" && (
						<motion.div
							key="register"
							initial={slideFromLeft.initial}
							animate={slideFromLeft.animate}
							exit={slideFromLeft.exit}
							transition={slideFromLeft.transition}
							style={{ width: "100%" }}
						>
							<RegisterForm />
						</motion.div>
					)}

					{/* LOGIN */}
					{mode === "login" && (
						<motion.div
							key="login"
							initial={slideFromRight.initial}
							animate={slideFromRight.animate}
							exit={slideFromRight.exit}
							transition={slideFromRight.transition}
							style={{ width: "100%" }}
						>
							<LoginForm />
						</motion.div>
					)}

					{/* OTP */}
					{mode === "otp" && (
						<motion.div
							key="otp"
							initial={{ opacity: 0, y: 100, scale: 0.8 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: 100, scale: 0.8 }}
							transition={tweenTransition}
							style={{ width: "100%" }}
						>
							<OTPForm/>
						</motion.div>
					)}
				</AnimatePresence>
			</Box>
		</Box>
	);
};

export default AuthPage;

const styles = createStyles({
	container: {
		minHeight: "100svh",
		display: "flex",
		flexDirection: "column",
	},
	content: {
		flex: 1,
		display: "flex",
		flexDirection: "row",
		position: "relative",
		overflow: "hidden",
	},
});
