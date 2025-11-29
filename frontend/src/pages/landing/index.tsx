import * as React from "react";
import LandingHeader from "./LandingHeader";
import HeroSection from "@/sections/HeroSection";
import { useAuthContext } from "@/providers/AuthProvider";
import { useNavigate } from "react-router-dom";

export {default as LandingHeader} from "./LandingHeader";

const LandingPage: React.FC = () => {
	const navigate = useNavigate();
	const { currentUser, isLoading } = useAuthContext();

	React.useEffect(() => {
		if (isLoading) return;
		if(currentUser) {
			navigate(`/${currentUser.uid}`);
		}
	}, [currentUser, navigate, isLoading]);

	if (isLoading) return null;
	if (currentUser) return null;

	return (
		<>
			<HeroSection />
			<LandingHeader />
		</>
	);
}

export default LandingPage;