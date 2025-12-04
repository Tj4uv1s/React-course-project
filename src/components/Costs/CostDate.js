import "./CostDate.css"

const CostDate = props => {
	const month = props.date.toLocaleString("uk-UA", { month: "long" })
	const day = props.date.toLocaleString("uk-UA", { day: "2-digit" })
	const year = props.date.getFullYear()

	return (
		<div className='cost-date'>
			<div className='cost-date__month'>{month}</div>
			<div className='cost-date__day'>{day}</div>
			<div className='cost-date__year'>{year}</div>
		</div>
	)
}

export default CostDate
