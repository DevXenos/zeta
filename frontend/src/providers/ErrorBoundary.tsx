import { Container, IconButton, Typography } from "@mui/material";
import React from "react";
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { toast } from "sonner";


type Props = {
	children: React.ReactNode;
};

type State = {
	hasError: boolean;
	errorMessage?: string;
};

export default class ErrorBoundary extends React.Component<Props, State> {
	state: State = { hasError: false };

	static getDerivedStateFromError() {
		return { hasError: true };
	}

	componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
		// Convert error to string
		const errorString = `${error.toString()}:${errorInfo.componentStack}`;

		this.setState({ errorMessage: errorString });

		console.log(errorString);
	}

	render() {
		if (this.state.hasError) {
			return (
				<Container>

					<IconButton>
						<ContentCopyIcon
							sx={ theme => ({
								position: "fixed",
								top: theme.spacing(2),
								right: theme.spacing(2),
							})}
							onClick={() => {
								if (this.state.errorMessage) {
									navigator.clipboard.writeText(this.state.errorMessage);

									toast.success("Error message copied to clipboard");
								}
							}}
						/>
					</IconButton>

					<Typography variant="h4">
						Something went wrong.
					</Typography>

					<Typography variant="h6" gutterBottom>
						<pre>{this.state.errorMessage}</pre>
					</Typography>
				</Container>
			);
		}

		return this.props.children;
	}
}
