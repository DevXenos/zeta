import { createStyle } from "@/utils/createStyle";
import { createStyles } from "@/utils/createStyles";

export const authStyles = createStyles({
	formContainer: theme => ({
		padding: {
			md: 3,
		},
		minHeight: "100svh",
		maxHeight: {
			xs: "auto",
			md: "100svh",
		},
		display: "flex",
		flexDirection: {
			xs: "column",
			md: "row",
		},
		gap: {
			xs: 0,
			md: 2,
		},
		background: {
			xs: theme.palette.background.paper,
			md: 'transparent',
		},
	}),
	form: theme => ({
		width: "100%",
		maxWidth: {
			xs: "100%",
			md: "50%",
			lg: 600,
		},
		overflow: {
			xs: "visible",
			md: "auto",
		},
		display: "flex",
		background: theme.palette.background.paper,
		boxShadow: {
			md: `0 0 10px ${theme.palette.primary.main}`
		},
		borderRadius: {
			xs: 0,
			md: 5
		},
	}),
	formContent: {
		width: "100%",
		padding: 3,
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		gap: 2,
		my: "auto",
	},
	title: {
		fontSize: 30,
	},
	cta: {
		width: "100%",
		maxWidth: {
			xs: "100%",
			md: 300,
		}
	},
	extra: theme => ({
		alignSelf: "flex-start",
		height: {
			xs: "auto",
			md: "100svh",
		},
		flex: {
			xs: 0,
			md: 1,
		},
		padding: 2,
		background: {
			md: "transparent",
		},
		display: "flex",
		flexDirection: "column",
		justifyContent: "center",
		alignItems: "center",
		opacity: 1,
		gap: 2,
	}),
	textLink: theme => ({
		display: "flex",
		alignItems: "center",
		gap: 1,
		fontSize: "1.2em",
	}),
	link: theme => ({
		position: "relative",
		cursor: "pointer",
		fontSize: "inherit",
		":before": createStyle({
			position: "absolute",
			content: "''",
			bottom: 0,
			left: "50%",
			right: '50%',
			height: '1px',
			backgroundColor: theme.palette.primary.main,
			transition: "all 0.3s ease",
		}),
		":hover": createStyle({
			":before": {
				left: 0,
				right: 0,
			},
		})
	})
});
