import { keyNames } from "@/configs/keys";
import { TokenPayload } from "@/types/TokenPayload";
import { formatDate } from "@/utils/formatDate";
import { SimpleCrypto } from "@/utils/SimpleCrypto";
import React from "react";

export const useDevToken = () => {
	const isDev = process.env.REACT_APP_ENV === "DEVELOPMENT";

	// Get token from localStorage
	const token = localStorage.getItem(keyNames.DEV_TOKEN) ?? null;

	const [expired, setExpired] = React.useState<boolean>(false);
	const [validated, setValidated] = React.useState<boolean>(false);

	React.useEffect(() => {
		if (!isDev) return;
		if (!token) return;

		const payload: TokenPayload = SimpleCrypto.decrypt<TokenPayload>(token);
		if (!payload) return;

		const currentTimestamp = Date.now();

		console.log(`Expired On: ${formatDate(payload.expiredOn)}`);

		if (payload.expiredOn < currentTimestamp) {
			setExpired(true);
			return;
		}

		setExpired(false);
		setValidated(true);
	}, [isDev, token]);

	const NoToken: React.FC = () => (
		<>
			<h1>No Dev Token Found</h1>
			<p>
				To access the dev tools, please store a valid development token in
				localStorage with key <code>devToken</code>.
			</p>
		</>
	);

	const ExpiredToken: React.FC = () => (
		<>
			<h1>Dev Token Expired</h1>
			<p>Your development token has expired. Please generate a new token to access the dev tools.</p>
		</>
	);

	const NotValidated: React.FC = () => (
		<>
			<h1>Token is not Valid</h1>
		</>
	);

	const handle = (): React.ReactNode => {
		if (!isDev) return <h1>Not in Development Mode</h1>;
		if (!token) return <NoToken />;
		if (expired) return <ExpiredToken />;
		if (!validated) return <NotValidated />;
		return null;
	};

	return {
		isDev,
		token,
		expired,
		validated,
		NoToken,
		ExpiredToken,
		NotValidated,
		handle,
	};
};
