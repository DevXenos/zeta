import { Box, Typography } from "@mui/material";
import * as React from "react";

const DatabasePage: React.FC = () => {
	const [isOnline, setIsOnline] = React.useState<boolean | null>(null);

	React.useEffect(() => {
		const checkServer = async () => {
			try {
				const response = await fetch("http://localhost:4000", { method: "HEAD" });
				setIsOnline(response.ok);
			} catch (error) {
				setIsOnline(false);
			}
		};

		checkServer();
	}, []);

	if (isOnline === null) return <Typography>Checking server...</Typography>;
	if (!isOnline) return <Typography>Server is not running!</Typography>;

	return (
		<Box
			border={0}
			component="iframe"
			src="http://localhost:4000"
			height="99.3%"
			width="100%"
		/>
	);
};

export default DatabasePage;
