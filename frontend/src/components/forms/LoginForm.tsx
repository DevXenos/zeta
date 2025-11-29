import { authStyles } from "@/styles/authStyles";
import { AuthData, AuthFormType } from "@/types/AuthTypes";
import { Box, Typography, Button, TextField, InputAdornment, IconButton } from "@mui/material";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import ExtraContent from "../ExtraContent";
import LoginOptions from "../LoginOptions";
import logo from "@/assets/images/logo.png";
import { mergeStyles } from "@/utils/mergeStyles";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const LoginForm: AuthFormType = () => {
	const navigate = useNavigate();

	const [data, setData] = React.useState<AuthData>({
		email: '',
		password: ''
	});

	const [showPassword, setShowPassword] = React.useState(false);

	const handleChangeData = (key: keyof AuthData, val: string) => {
		setData(prev => ({
			...prev,
			[key]: val
		}));
	};

	const handleTogglePassword = () => {
		setShowPassword(prev => !prev);
	};

	const handleSubmit = () => {
		console.log("Login data:", data);
	};

	return (
		<Box sx={mergeStyles(authStyles.formContainer, { flexDirection: { xs: "column", md: "row-reverse" } })}>
			<Box sx={authStyles.form}>
				<Box sx={authStyles.formContent}>
					<Box component="img" src={logo} sx={{ width: 150, height: 150, display: { xs: "block", md: "none" }, mb: 2 }} />

					<Typography variant="h4" gutterBottom sx={authStyles.title}>
						Welcome Back
					</Typography>
					<Typography variant="body2" color="textSecondary" mb={2} textAlign="center">
						Enter your credentials to access your account.
					</Typography>

					<LoginOptions />

					<TextField
						fullWidth
						placeholder="Enter your Email"
						label="Email"
						value={data.email}
						onChange={(e) => handleChangeData('email', e.target.value)}
						sx={{ mb: 2 }}
					/>

					<TextField
						fullWidth
						placeholder="Enter your Password"
						label="Password"
						type={showPassword ? "text" : "password"}
						value={data.password}
						onChange={(e) => handleChangeData('password', e.target.value)}
						sx={{ mb: 2 }}
						InputProps={{
							endAdornment: (
								<InputAdornment position="end">
									<IconButton onClick={handleTogglePassword} edge="end">
										{showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
									</IconButton>
								</InputAdornment>
							)
						}}
					/>

					<Button
						variant="contained"
						fullWidth
						onClick={handleSubmit}
						sx={authStyles.cta}
					>
						Login
					</Button>
				</Box>
			</Box>

			<ExtraContent>
				<Box display="flex" flexDirection="column" alignItems="center" textAlign="center" gap={1.5}>
					<Box component="img" src={logo} sx={{ width: 250, height: 250, display: { xs: "none", md: "block" }, mb: 2 }} />

					<Typography variant="h5" fontWeight={600} sx={authStyles.title}>
						New Here?
					</Typography>

					<Typography variant="body2" color="textSecondary" mb={2} textAlign="center">
						Sign up today to get full access to all features.
					</Typography>

					<Button
						variant="outlined"
						onClick={() => navigate("/auth/register", { replace: true })}
						sx={authStyles.cta}
					>
						Create Account
					</Button>
				</Box>
			</ExtraContent>
		</Box>
	);
};

export default LoginForm;
