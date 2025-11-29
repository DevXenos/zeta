import { useDevToken } from "@/hooks/useDevToken";
import {
	Box,
	List,
	ListItem,
	ListItemButton,
	ListItemIcon,
	ListItemText,
	Typography,
	Collapse,
} from "@mui/material";
import * as React from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { devToolsLinks } from "@/configs/links"; // your global links
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

const DevTools: React.FC = () => {
	const { handle } = useDevToken();
	const Component = handle();
	const [openIndexes, setOpenIndexes] = React.useState<number[]>([]);
	const navigate = useNavigate();
	const location = useLocation();

	// Expand parent if a child is active
	React.useEffect(() => {
		devToolsLinks.forEach((item, index) => {
			if (item.childLinks?.some(child => child.href === location.pathname)) {
				setOpenIndexes(prev => (prev.includes(index) ? prev : [...prev, index]));
			}
		});
	}, [location.pathname]);

	const handleToggle = (index: number) => {
		setOpenIndexes(prev =>
			prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
		);
	};

	if (Component) return <>{Component}</>;

	return (
		<Box display="flex" flexDirection="row" height="100svh" overflow="hidden">
			{/* Sidebar */}
			<Box width={350} m={2} boxShadow={'0 0 5px'}>
				<List>
					<Typography variant="h6" padding={2}>
						Dev Tools
					</Typography>

					{devToolsLinks.map((item, index) => {
						const hasChildren = !!item.childLinks?.length;
						const isOpen = openIndexes.includes(index);
						const isActiveParent = item.href === location.pathname;

						return (
							<React.Fragment key={index}>
								<ListItem disablePadding>
									<ListItemButton
										onClick={() => {
											if (hasChildren) {
												handleToggle(index);
											} else if (item.href) {
												navigate(item.href);
											}
										}}
										sx={{
											backgroundColor: isActiveParent ? "rgba(25, 118, 210, 0.08)" : "inherit",
										}}
									>
										<ListItemIcon>{item.icon}</ListItemIcon>
										<ListItemText primary={item.label} />
										{hasChildren ? (isOpen ? <ExpandLess /> : <ExpandMore />) : null}
									</ListItemButton>
								</ListItem>

								{/* Render child links */}
								{hasChildren && (
									<Collapse in={isOpen} timeout="auto" unmountOnExit>
										<List component="div" disablePadding>
											{item.childLinks!.map((child, childIndex) => {
												const isChildActive = child.href === location.pathname;
												return (
													<ListItem key={childIndex} sx={{ pl: 4 }}>
														<ListItemButton
															onClick={() => child.href && navigate(child.href)}
															sx={{
																backgroundColor: isChildActive
																	? "rgba(25, 118, 210, 0.08)"
																	: "inherit",
															}}
														>
															<ListItemIcon>{child.icon}</ListItemIcon>
															<ListItemText primary={child.label} />
														</ListItemButton>
													</ListItem>
												);
											})}
										</List>
									</Collapse>
								)}
							</React.Fragment>
						);
					})}
				</List>
			</Box>

			<Box flexGrow={1} overflow="auto">
				<Outlet />
			</Box>
		</Box>
	);
};

export default DevTools;
