export function formatDate(date: string | Date): string {
	const d = new Date(date)

	const day = String(d.getDate()).padStart(2, '0')
	const month = String(d.getMonth() + 1).padStart(2, '0')
	const year = d.getFullYear()

	const hours = String(d.getHours()).padStart(2, '0')
	const minutes = String(d.getMinutes()).padStart(2, '0')

	return `${day}.${month}.${year}, ${hours}:${minutes}`
}

export function formatDateUA(date: string | Date): string {
	const d = new Date(date)

	const day = String(d.getDate()).padStart(2, '0')

	const monthsUA = [
		'січ',
		'лют',
		'бер',
		'квіт',
		'трав',
		'черв',
		'лип',
		'серп',
		'вер',
		'жовт',
		'лист',
		'груд'
	]

	const month = monthsUA[d.getMonth()]

	return `${day} ${month}`
}

export function formatTime(date?: string) {
	if (!date) return ''

	const d = new Date(date)

	if (isNaN(d.getTime())) return ''

	return new Intl.DateTimeFormat('en-US', {
		hour: '2-digit',
		minute: '2-digit',
		hour12: false
	}).format(d)
}
