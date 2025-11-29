import * as React from 'react';
import { onDev } from '@/utils/onDev';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import LandingPage from '@/pages/landing';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { theme } from './configs/theme';
import AuthPage from './pages/auth';
import HomePage from './pages/home';
import { toast } from 'sonner';
import { SimpleCrypto } from './utils/SimpleCrypto';
import { TokenPayload } from './types/TokenPayload';
import { keyNames } from './configs/keys';
import { DevToolsRoutesFragment } from './pages/dev-tools/DevToolsRouter';

function App() {

	const isConfigured = React.useRef(false);

	React.useEffect(() => {
		onDev(() => {
			if (isConfigured.current) return;
			isConfigured.current = true;

			document.addEventListener('keydown', (e) => {
				if (e.ctrlKey && e.shiftKey && e.key === 'D') {
					e.preventDefault();

					const token = SimpleCrypto.encrypt<TokenPayload>({
						devToolsAccess: true,
						expiredOn: Date.now() + 1000 * 60 * 60 * 2, // 2 hour
					});

					localStorage.setItem(keyNames.DEV_TOKEN, token);
					const target = "/dev-tools";

					const newHref = `${target}`;

					if (window.location.pathname.startsWith(target)) { 
						window.location.replace(newHref);
						return;
					} else {
						return window.location.href = newHref;
					}
				}
			});

			toast.warning("App is running in development mode");
		});
	}, []);

	return (
		<>
			<BrowserRouter>
				<ThemeProvider theme={theme}>
					<CssBaseline />

					<Routes>
						<Route path='/' element={<LandingPage />} />
						<Route path="/:id" element={<HomePage />} />
						<Route path='/auth/:mode' element={<AuthPage />} />

						{onDev(() => <>{DevToolsRoutesFragment}</>)}
					</Routes>

				</ThemeProvider>
			</BrowserRouter>
		</>
	);
}

export default App;
