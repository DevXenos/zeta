import { createTheme } from "@mui/material";

const bgMain = "hsl(228, 77.46478873239437%, 7%)";
const primaryMain = "#00FFFF";

export const theme = createTheme({
	palette: {
		mode: "dark",
		primary: {
			main: primaryMain,
		},
		background: {
			default: bgMain,
			paper: "#0A1A45",
		},
	},
	components: {
		MuiButton: {
			styleOverrides: {
				root: {
					textTransform: "none",
					minHeight: 50,
					fontSize: 17,
					fontWeight: 600,
				},
			}
		},
		MuiContainer: {
			defaultProps: {
				maxWidth: "lg"
			}
		}
	}
});