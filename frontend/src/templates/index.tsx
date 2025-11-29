import { Container, Typography, Card, CardActionArea, CardContent, Grid } from "@mui/material";
import * as React from "react";
import { Link as RouterLink } from "react-router-dom";

const templates = [
	{
		name: "Confirm Email",
		description: "A simple template for email verification messages.",
		path: "/templates/confirm-email",
	},
];

const TemplateDashboard: React.FC = () => {
	return (
		<Container sx={{ py: 5 }}>
			<Typography variant="h4" fontWeight={600} gutterBottom align="center">
				Templates Dashboard
			</Typography>
			<Typography
				variant="body1"
				color="text.secondary"
				align="center"
				mb={4}
			>
				Preview and manage your email templates here.
			</Typography>

			<Grid container spacing={3} justifyContent="center">
				{templates.map((template) => (
					<Grid key={template.path}>
						<Card
							sx={{
								transition: "0.3s",
								"&:hover": {
									boxShadow: 6,
									transform: "translateY(-4px)",
								},
							}}
						>
							<CardActionArea component={RouterLink} to={template.path}>
								<CardContent>
									<Typography variant="h6" fontWeight={500} gutterBottom>
										{template.name}
									</Typography>
									<Typography variant="body2" color="text.secondary">
										{template.description}
									</Typography>
								</CardContent>
							</CardActionArea>
						</Card>
					</Grid>
				))}
			</Grid>
		</Container>
	);
};

export default TemplateDashboard;
