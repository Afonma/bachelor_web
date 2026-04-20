export function formatPrice(
	price: number,
	opts: Intl.NumberFormatOptions = {}
) {
	return new Intl.NumberFormat('uk-UA', {
		style: 'currency',
		currency: 'UAH',
		currencyDisplay: 'narrowSymbol',
		...opts
	}).format(price)
}
