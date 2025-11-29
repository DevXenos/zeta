import { authStyles } from "@/styles/authStyles";
import { AuthData, AuthFormType } from "@/types/AuthTypes";
import { Box, Typography, Button, TextField } from "@mui/material";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import ExtraContent from "../ExtraContent";
import LoginOptions from "../LoginOptions";
import logo from "@/assets/images/logo.png";
import { mergeStyles } from "@/utils/mergeStyles";
import { toast } from "sonner";
import { useAuthContext } from "@/providers/AuthProvider";

type RegisterDataType = {
	confirmPassword: string;
	name: string;
} & AuthData;

const RegisterForm: AuthFormType = () => {
	const navigate = useNavigate();
	const {createAccount} = useAuthContext()

	const [data, setData] = React.useState<RegisterDataType>({
			'email': '',
			'password': '',
			'confirmPassword': "",
			'name': ''
		});
	
		const handleChangeData = (key: keyof RegisterDataType, val: string) => {
			setData((prev) => ({
				...prev,
				[key]: val,
			}));
		}

	const handleSubmit = () => {
		if (data.password.trim() !== data.confirmPassword.trim()) return alert("Password not macthed");
		toast.promise(
			createAccount(data),
			{
				loading: "Creating your account...",
				success: (user) => {
					navigate('/auth/otp', { replace: true });
					return "Account created successfully!";
				},
				error: (err) => `Error creating account: ${err.message}`,
			}
		)
	}

	return (
		<Box sx={mergeStyles(authStyles.formContainer)}>
			<Box sx={authStyles.form}>
				<Box sx={authStyles.formContent}>
					<Box component="img" src={logo} sx={{
						width: 150,
						height: 150,
						display: {
							xs: "block",
							md: "none"
						}
					}} />

					<Typography variant="h4" gutterBottom sx={authStyles.title}>
						Join Us Today
					</Typography>
					<Typography variant="body2" color="textSecondary" mb={2} textAlign={'center'}>
						Create your account to get full access to all features and start your journey with us.
					</Typography>

					<LoginOptions />

					<TextField 
						fullWidth
						placeholder="Enter your Name" 
						label="Name"
						value={data.name}
						onChange={(e) => handleChangeData('name', e.target.value)}
					/>
					<TextField 
						fullWidth
						placeholder="Enter your Email" 
						label="Email"
						value={data.email}
						onChange={(e) => handleChangeData('email', e.target.value)}
					/>
					<TextField 
						fullWidth
						placeholder="Enter your Password" 
						label="Password"
						type="password"
						value={data.password}
						onChange={(e) => handleChangeData('password', e.target.value)}
					/>
					<TextField 
						fullWidth
						placeholder="Confirm your Password" 
						label="Confirm Password" 
						type="password"
						value={data.confirmPassword}
						onChange={(e) => handleChangeData('confirmPassword', e.target.value)}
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
				<Box
					display="flex"
					flexDirection="column"
					alignItems="center"
					textAlign="center"
					gap={1.5}
				>
					{/* Optional icon or illustration */}
					<Box component="img" src={logo} sx={{
						width: 250,
						height: 250,
						display: {
							xs: "none",
							md: "block"
						}
					}} />

					<Typography variant="h5" fontWeight={600} sx={authStyles.title}>
						Already Have an Account?
					</Typography>
					<Typography variant="body2" color="textSecondary" mb={2} textAlign={'center'}>
						If you already have an account, log in here to continue enjoying our services.
					</Typography>
					<Button
						variant="outlined"
						onClick={() => navigate("/auth/login", {replace: true})}
						sx={authStyles.cta}
					>
						Log In
					</Button>
				</Box>
			</ExtraContent>
		</Box>
	);
};

export default RegisterForm;
