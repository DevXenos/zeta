import { User } from "firebase/auth";
import React from "react";

export type AuthUserData = {
	email: string;
	password: string;
}

export type AuthContextType = {
	isLoading: boolean;
	currentUser: User | undefined;
	login: (data: AuthUserData) => Promise<User>;
	createAccount: (data: AuthUserData & {name: string}) => Promise<User>;
	logout: () => Promise<void>;
}

export type AuthContextProps = {
	children?: React.ReactNode;
};

export type AuthContextFunction = React.FC<AuthContextProps>;