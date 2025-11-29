import { SxProps, Theme } from "@mui/material";

export const mergeStyles = (...styles: SxProps<Theme>[]): SxProps<Theme> => {
	return (theme: Theme) => {
		const resolved = styles.map((sx) =>
			typeof sx === "function" ? sx(theme) : sx
		);

		// Deep merge (simple version)
		return resolved.reduce((acc, style) => {
			if (!style) return acc;

			Object.entries(style).forEach(([key, value]) => {
				const prev = acc[key];

				// If both previous & next are objects → merge
				if (
					typeof prev === "object" &&
					prev !== null &&
					!Array.isArray(prev) &&
					typeof value === "object" &&
					value !== null &&
					!Array.isArray(value)
				) {
					acc[key] = { ...prev, ...value };
				} else {
					acc[key] = value;
				}
			});

			return acc;
		}, {} as any);
	};
};
