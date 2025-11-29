import { Box, Divider, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { authStyles } from "@/styles/authStyles";
import React, { ReactNode } from "react";

type Props = {
	children?: ReactNode;
}

const ExtraContent: React.FC<Props> = ({ children }) => {

	return (
		<Box
			component={motion.div}
			sx={authStyles.extra}
			initial={{ opacity: 0, y: 100, scale: 0.98 }}
			animate={{ opacity: 1, y: 0, scale: 1 }}
			exit={{ opacity: 0, y: 100, scale: 0.98 }} // <-- exit animation
			transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
		>
			{children ? children : (
				<>
					<Typography variant="h4" gutterBottom>
						Welcome!
					</Typography>
					<Typography variant="body1">
						Some extra content here. Make it informative or visually appealing.
					</Typography>
				</>
			)}

		</Box>
	);
};

export default ExtraContent;
