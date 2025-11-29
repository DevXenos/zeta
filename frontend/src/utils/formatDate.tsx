export type FormatDateOptions = {
	is24Hour?: boolean;
	format?: 'YYYY-MM-DD' | 'MM-DD-YYYY' | 'DD-MM-YYYY';
	showMonthName?: boolean;
	showTimezone?: boolean;
	showSeconds?: boolean;
	showDate?: boolean;
	showTime?: boolean;
};

export const formatDate = (
	date: number,
	options: FormatDateOptions = {
		is24Hour: true,
		format: 'YYYY-MM-DD',
		showMonthName: false,
		showTimezone: false,
		showSeconds: true,
		showDate: true,
		showTime: true,
	}
): string => {
	const d = new Date(date);

	let day = d.getDate().toString().padStart(2, '0');
	let month = (d.getMonth() + 1).toString().padStart(2, '0'); // Months are 0-indexed
	const year = d.getFullYear();

	// Optionally show month name
	if (options.showMonthName) {
		const monthNames = [
			'January', 'February', 'March', 'April', 'May', 'June',
			'July', 'August', 'September', 'October', 'November', 'December'
		];
		month = monthNames[d.getMonth()];
	}

	// Format date string based on `format` option
	let dateStr = '';
	if (options.showDate) {
		switch (options.format) {
			case 'MM-DD-YYYY':
				dateStr = `${month}-${day}-${year}`;
				break;
			case 'DD-MM-YYYY':
				dateStr = `${day}-${month}-${year}`;
				break;
			default: // YYYY-MM-DD
				dateStr = `${year}-${month}-${day}`;
		}
	}

	// Format time string
	let timeStr = '';
	if (options.showTime) {
		let hours = d.getHours();
		const minutes = d.getMinutes().toString().padStart(2, '0');
		const seconds = d.getSeconds().toString().padStart(2, '0');

		let ampm = '';
		if (!options.is24Hour) {
			ampm = hours >= 12 ? 'PM' : 'AM';
			hours = hours % 12 || 12; // convert 0 to 12
		}
		const hourStr = hours.toString().padStart(2, '0');
		timeStr = `${hourStr}:${minutes}`;
		if (options.showSeconds) {
			timeStr += `:${seconds}`;
		}
		if (ampm) timeStr += ` ${ampm}`;
	}

	// Combine date and time
	let result = '';
	if (dateStr && timeStr) {
		result = `${dateStr} ${timeStr}`;
	} else if (dateStr) {
		result = dateStr;
	} else if (timeStr) {
		result = timeStr;
	}

	// Add timezone if requested
	if (options.showTimezone) {
		const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
		result += ` (${tz})`;
	}

	return result;
};
