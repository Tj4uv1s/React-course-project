import "./CostList.css"
import CostItem from "../CostItem"

function CostList(props) {
	if (props.costs.length === 0) {
		return <h2 className='cost-list__fallback'>Нет затрат за выбранный год.</h2>
	}
	return (
		<ul className='cost-list'>
			{props.costs.map(cost => (
				<CostItem
					key={cost.id}
					title={cost.title}
					amount={cost.amount}
					date={cost.date}
				/>
			))}
		</ul>
	)
}

export default CostList
