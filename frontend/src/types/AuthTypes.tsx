import React from "react";

export type AuthMode = "login" | "register" | "otp";

// Base Auth Data
export type AuthData = {
	email: string;
	password: string;
}

export type AuthFormProps<T extends AuthData> = {
}

export type AuthFormType<K extends AuthData = AuthData, T = {}> = React.FC<AuthFormProps<K> & T>;

export type AuthParams = {
	mode: AuthMode;
}