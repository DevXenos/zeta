import { SxProps, Theme } from "@mui/material";
import React from "react";

export type SectionProps = {
	height?: string;
	sx?: SxProps<Theme>;
}

export type SectionType<T={}> = React.FC<SectionProps & T>;