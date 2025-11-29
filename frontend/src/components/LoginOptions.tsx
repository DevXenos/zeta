import { Divider, IconButton, Stack, Typography } from "@mui/material";
import * as React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import GoogleIcon from '@mui/icons-material/Google';

const LoginOptions: React.FC = () => {
	return (
		<>
			<Stack direction={'row'} gap={2}>
				<IconButton size="large">
					<GitHubIcon/>
				</IconButton>

				<IconButton size="large">
					<GoogleIcon/>
				</IconButton>
			</Stack>

			<Stack width={'100%'} direction={'row'} alignItems={'center'} gap={2}>
				<Divider sx={{ flex: 1 }} />
				<Typography>or</Typography>
				<Divider sx={{ flex: 1 }} />
			</Stack>
		</>
	);
}

export default LoginOptions;