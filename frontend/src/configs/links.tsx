import * as React from "react";
import TerminalIcon from '@mui/icons-material/Terminal';
import StorageIcon from '@mui/icons-material/Storage';
import BugReportIcon from '@mui/icons-material/BugReport';
import ApiIcon from '@mui/icons-material/Api';
import FolderIcon from '@mui/icons-material/Folder';
import EmailIcon from '@mui/icons-material/Email';
import ConsolePage from "@/pages/dev-tools/pages/ConsolePage";
import DatabasePage from "@/pages/dev-tools/pages/DatabasePage";
import LogsPage from "@/pages/dev-tools/pages/LogsPage";
import ApiExplorerPage from "@/pages/dev-tools/pages/ApiExplorerPage";
import ConfirmEmailTemplate from "@/templates/ConfirmEmailTemplate";

export type LinksType = {
	label: string;
	parentHref?: string; // optional, if this is a child
	href: string;
	component: React.ReactNode;
	icon?: React.ReactNode;
	childLinks?: {
		icon: React.ReactNode;
		label: string;
		href: string;
		component: React.ReactNode;
	}[];
};

// Global dev-tools routes + sidebar items
export const devToolsLinks: LinksType[] = [
	{
		label: "Console",
		href: "/dev-tools/console",
		component: <ConsolePage />,
		icon: <TerminalIcon />,
	},
	{
		label: "Database",
		href: "/dev-tools/database",
		component: <DatabasePage />,
		icon: <StorageIcon />,
	},
	{
		label: "Logs",
		href: "/dev-tools/logs",
		component: <LogsPage />,
		icon: <BugReportIcon />,
	},
	{
		label: "API Explorer",
		href: "/dev-tools/api-explorer",
		component: <ApiExplorerPage />,
		icon: <ApiIcon />,
	},
	{
		label: "Templates",
		href: "/dev-tools/templates", // can be a dummy route if needed
		icon: <FolderIcon />,
		childLinks: [
			{
				label: "Confirm Email",
				href: "/dev-tools/confirm-email-template",
				component: <ConfirmEmailTemplate verificationLink="" />,
				icon: <EmailIcon />,
			},
			// You can add more templates here
		],
		component: <></>, // parent route itself can render Outlet only
	},
];
