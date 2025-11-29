// DevToolsRouter.tsx
import * as React from "react";
import { Route, Navigate } from "react-router-dom";
import DevTools from ".";
import { devToolsLinks } from "@/configs/links";
import { Box } from "@mui/material";

// Flatten devToolsLinks for routing
const flattenLinks = (links: typeof devToolsLinks) => {
	const flat: { href: string; component: React.ReactNode }[] = [];

	links.forEach(link => {
		if (link.href && link.component) flat.push({ href: link.href, component: link.component });
		if (link.childLinks) {
			link.childLinks.forEach(child => {
				if (child.href && child.component) flat.push({ href: child.href, component: child.component });
			});
		}
	});

	return flat;
};

const flatLinks = flattenLinks(devToolsLinks);

const TemplateWrapper: React.FC<{ isTemplate: boolean; children: React.ReactNode }> = ({ isTemplate, children }) => {
	if (!isTemplate) return <>{children}</>;
	return (
		<Box height="100svh" display="flex">
			<Box margin={'auto'}>
				{children}
			</Box>
		</Box>
	);
};

export const DevToolsRoutesFragment = (
	<Route path="/dev-tools" element={<DevTools />}>
		{/* Redirect to first child */}
		<Route index element={<Navigate to={flatLinks[0]?.href || ""} />} />

		{/* Generate child routes dynamically */}
		{flatLinks.map(child => {
			const isTemplate = child.href.includes("template");
			return (
				<Route
					key={child.href}
					path={child.href.replace("/dev-tools/", "")}
					element={<TemplateWrapper isTemplate={isTemplate}>{child.component}</TemplateWrapper>}
				/>
			);
		})}
	</Route>
);

export default DevToolsRoutesFragment;
