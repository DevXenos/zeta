export const onDev = <T = void>(callback: () => T): T | undefined => {
	const env = process.env.REACT_APP_ENV || "DEVELOPMENT";
	if (env === "DEVELOPMENT") {
		return callback();
	}
	return undefined;
};
