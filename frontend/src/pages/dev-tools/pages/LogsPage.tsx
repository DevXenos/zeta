import * as React from "react";
import { Box } from "@mui/material";
import axios from "axios";
import { APIGetLogsResult } from "@/types/APITypes";

const LogsPage: React.FC = () => {

	const [logs, setLogs] = React.useState<string[]>([]);

	React.useEffect(() => {
		const fetchLogs = async () => {
			axios.get<APIGetLogsResult>('/api/getLogs')
				.then((response => {
					setLogs(response.data.logs);
				}))
		 };

		fetchLogs();
	}, []);

	return (
		<Box>
			<h1>Logs Page</h1>

			<Box
				component="pre"
				sx={{
					padding: 2,
					borderRadius: 1,
					maxHeight: '70vh',
					overflowY: 'auto',
				}}
			>
				{logs.length === 0 ? (
					<p>No logs available.</p>
				) : (
					logs.map((log, index) => (
						<div key={index}>{log}</div>
					))
				)}
			</Box>
		</Box>
	);
}

export default LogsPage;