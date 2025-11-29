import { auth } from "@/configs/firebaseConfig";
import {
	onAuthStateChanged,
	signInWithEmailAndPassword,
	signOut,
	createUserWithEmailAndPassword,
	updateProfile,
	User,
} from "firebase/auth";
import * as React from "react";
import { AuthContextType, AuthContextFunction } from "@/types/AuthContextTypes";
import { Container } from "@mui/material";

export const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: AuthContextFunction = ({ children }) => {
	const [isLoading, setLoading] = React.useState(true);
	const [currentUser, setCurrentUser] = React.useState<User | undefined>(undefined);

	React.useEffect(() => {
		const unsub = onAuthStateChanged(auth, (user) => {
			setCurrentUser(user ?? undefined);
			setLoading(false);
		});

		return () => unsub(); // cleanup on unmount
	}, []);

	// LOGIN
	const login: AuthContextType["login"] = async ({ email, password }) => {
		const cred = await signInWithEmailAndPassword(auth, email, password);
		setCurrentUser(cred.user);
		return cred.user;
	};

	// CREATE ACCOUNT
	const createAccount: AuthContextType["createAccount"] = async ({ email, password, name }) => {
		const cred = await createUserWithEmailAndPassword(auth, email, password);

		await updateProfile(cred.user, {
			displayName: name,
		});

		// force refresh
		setCurrentUser({ ...cred.user });

		return cred.user;
	};

	// LOGOUT
	const logout: AuthContextType["logout"] = async () => {
		await signOut(auth);
		setCurrentUser(undefined);
	};

	if (isLoading) {
		return (
			<Container>
				<h1>Loading...</h1>
			</Container>
		);
	}

	return (
		<AuthContext.Provider
			value={{
				isLoading,
				currentUser,
				login,
				createAccount,
				logout,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuthContext = () => {
	const context = React.useContext(AuthContext);
	if (!context) {
		throw new Error(
			`${useAuthContext.name} must be used inside an <${AuthProvider.name}>.` +
			` Wrap your components with <${AuthProvider.name}>.`
		);
	}
	return context;
};
