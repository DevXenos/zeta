import { createStyles } from "@/utils/createStyles";
import { Box } from "@mui/material";
import * as React from "react";

const BackgroundEffect: React.FC = () => {
	return <Box sx={styles.backgroundEffect} />;
};

export default BackgroundEffect;

const styles = createStyles({
	backgroundEffect: {
		position: "fixed", // cover entire viewport
		top: 0,
		left: 0,
		width: "100vw",
		height: "100vh",
		background: "radial-gradient(circle at 20% 30%, #00e0ff33, transparent 40%), radial-gradient(circle at 80% 70%, #ff00c833, transparent 40%)",
		filter: "blur(120px)",
		zIndex: -1, // behind all content
		pointerEvents: "none",
	},
});
