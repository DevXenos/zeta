import { SxType } from "@/types/SxType";

// The generic K extends string ensures keys are preserved
export const createStyles = <K extends string>(styles: Record<K, SxType>) => {
	return styles;
};