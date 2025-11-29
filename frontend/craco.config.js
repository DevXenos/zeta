// craco.config.js
const path = require('path');

module.exports = {
	webpack: {
		alias: {
			'@': path.resolve(__dirname, 'src'),        // your usual src alias
			'@zeta': path.resolve(__dirname, 'src', 'packages'),      // alias pointing to project root
		},
	},
};
