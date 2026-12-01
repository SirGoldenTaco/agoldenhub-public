const nums = (v) =>
	String(v || '')
		.replace(/^v/, '')
		.split('.')
		.map((n) => parseInt(n, 10) || 0);
function cmp(a, b) {
	const x = nums(a),
		y = nums(b);
	for (let i = 0; i < Math.max(x.length, y.length); i++)
		if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0) ? 1 : -1;
	return 0;
}
const tidy = (v) => {
	const p = String(v || '')
		.trim()
		.split('.');
	while (p.length > 2 && p[p.length - 1] === '0') p.pop();
	return p.join('.');
};

export { cmp, tidy };
