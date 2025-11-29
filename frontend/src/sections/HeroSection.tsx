import { useAuthContext } from "@/providers/AuthProvider";
import { SectionType } from "@/types/SectionType";
import { SxType } from "@/types/SxType";
import { createStyles } from "@/utils/createStyles";
import { mergeStyles } from "@/utils/mergeStyles";
import { Box, Button, Container, Paper, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

type Props = {
	containerSx?: SxType;
};

const HeroSection: SectionType<Props> = ({ height = "100svh", sx = {}, containerSx = {} }) => {

	const { currentUser } = useAuthContext();
	const navigate = useNavigate();

	return (
		<Box sx={mergeStyles(styles.root, { minHeight: height }, sx)}>
			<Container sx={mergeStyles(styles.container, containerSx)}>
				<Box sx={mergeStyles({ height: { xs: height, md: 'auto' } }, styles.wrapper)}>
					<Typography variant="h1" sx={styles.title}>
						ZETA
					</Typography>
					<Typography variant="h3" sx={styles.subtitle}>
						The Future of Development Tools
					</Typography>

					<Typography variant="body1" sx={styles.message}>
						Build smarter applications, accelerate workflows, and innovate at lightning speed with ZETA's cutting-edge APIs and components.
					</Typography>

					<Stack mt={2} direction={{
						xs: 'column',
						md: 'row'
					}} sx={{ width: '100%', justifyContent: 'center' }} gap={2}>
						<Button variant="contained" sx={styles.cta} onClick={() => {
							if(currentUser) {
								navigate(`/${currentUser.uid}`)
							}else {
								navigate('/auth/login');
							}
						}}>
							Login
						</Button>

						<Button variant="outlined" sx={styles.cta}>
							Documentation
						</Button>
					</Stack>
				</Box>

				<Stack
					direction={{ xs: "column", sm: "row" }}
					spacing={3}
					sx={styles.featureStack}
				>
					<Paper sx={styles.paper}>⚡ High-Performance APIs</Paper>
					<Paper sx={styles.paper}>💡 Reusable Components</Paper>
					<Paper sx={styles.paper}>🚀 Lightning-Fast Workflow</Paper>
				</Stack>
			</Container>
		</Box>
	);
};

export default HeroSection;

const styles = createStyles({
	root: {
		position: "relative",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		width: "100%",
		color: "text.primary",
		overflow: "hidden",
		paddingBottom: 2,
	},
	container: {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		textAlign: "center",
		gap: 3,
		padding: "0 16px",
		maxWidth: 1000,
	},
	wrapper: {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: {
			xs: "center",
			md: "flex-start",
		},
	},
	title: {
		fontWeight: 900,
		fontSize: { xs: "3rem", sm: "4rem", md: "5rem", lg: "6rem" },
		lineHeight: 1.1,
		letterSpacing: "0.05em",
		textTransform: "uppercase",
		background: "linear-gradient(90deg, #00e0ff, #ff00c8, #00ffae)",
		WebkitBackgroundClip: "text",
		WebkitTextFillColor: "transparent",
		backgroundSize: "200% auto",
		animation: "gradientShimmer 5s linear infinite",
		"@keyframes gradientShimmer": {
			"0%": { backgroundPosition: "0% 0%" },
			"100%": { backgroundPosition: "200% 0%" },
		},
	},
	subtitle: {
		fontWeight: 500,
		fontSize: { xs: "1.25rem", sm: "1.5rem", md: "2rem", lg: "2.25rem" },
		lineHeight: 1.4,
		opacity: 0.85,
		mt: 1,
	},
	message: {
		fontSize: { xs: "1rem", sm: "1.125rem", md: "1.25rem" },
		lineHeight: 1.6,
		opacity: 0.8,
		mt: 2,
		maxWidth: 650,
	},
	cta: {
		width: "100%",
		maxWidth: {
			xs: "100svw",
			md: 240,
		},
		padding: "12px 28px",
		fontWeight: 700,
		textTransform: "none",
		borderRadius: 8,
	},
	featureStack: {
		mt: 6,
		width: "100%",
		justifyContent: "center",
	},
	paper: theme => ({
		flex: 1,
		px: 4,
		py: 3,
		textAlign: "center",
		borderRadius: 3,
		backgroundColor: theme.palette.background.paper,
		border: `1px solid ${theme.palette.primary.main}`,
		boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
		fontWeight: 600,
		opacity: 0.95,
		transition: "all 0.3s ease",
		"&:hover": {
			transform: "translateY(-6px)",
			boxShadow: "0 12px 36px rgba(0,0,0,0.4)",
		},
	}),

});
