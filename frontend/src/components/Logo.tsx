// Logo: Placeholder
import { mergeStyles } from "@/utils/mergeStyles";
import { Paper, SxProps, Theme } from "@mui/material";
import * as React from "react";

type Props = {
	sx?: SxProps<Theme>;
}

const Logo: React.FC<Props> = ({sx={}}) => {
	return (
		<Paper sx={mergeStyles({
			width: 200,
			aspectRatio: 1 / 1
		}, sx)}></Paper>
	);
}

export default Logo;