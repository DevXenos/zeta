import { useAuthContext } from "@/providers/AuthProvider";
import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";

const HomePage: React.FC = () => {
	const { id } = useParams();
	const { currentUser, isLoading } = useAuthContext();
	const navigate = useNavigate();

	React.useEffect(() => {
		if (isLoading) return;

		if (!currentUser) {
			navigate("/auth/login");
			return;
		}

		if (id !== currentUser.uid) {
			navigate(`/${currentUser.uid}`);
		}
	}, [id, currentUser, isLoading, navigate]);

	if (isLoading) return null;
	if (!currentUser) return null;
	if (id !== currentUser.uid) return null;

	return (
		<>
			<h1>Validated</h1>
		</>
	);
};

export default HomePage;
