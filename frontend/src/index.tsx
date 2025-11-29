import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './providers/AuthProvider';
import ErrorBoundry from './providers/ErrorBoundary';
import { Toaster } from 'sonner';
import { onDev } from './utils/onDev';

// 🚫 Disable React red error overlay (DEV ONLY)
onDev(() => {
	const hook = (window as any).__REACT_DEVTOOLS_GLOBAL_HOOK__;
	if (hook) {
		hook.onCommitFiberRoot = () => { };
	}
});
// if (import.meta.env.DEV) {
// }

const root = ReactDOM.createRoot(
	document.getElementById('root') as HTMLElement
);

root.render(
	<React.StrictMode>
		<ErrorBoundry>
			<AuthProvider>
				<App />
			</AuthProvider>
		</ErrorBoundry>
		<Toaster />
	</React.StrictMode>
);
