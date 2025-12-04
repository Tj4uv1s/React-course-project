import CostItem from "./CostItem"
import Card from "../UI/Card"
import CostsFilter from "./CostsFilter/CostsFilter"
import "./Costs.css"
import { useState } from "react"

const Costs = props => {
	const [currentYear, setCurrentYear] = useState("2023")

	const changeYear = selectedYear => {
		setCurrentYear(selectedYear)
	}

	let filteredCosts = props.costs.filter(cost => {
		return cost.date.getFullYear().toString() === currentYear
	})

	return (
		<div>
			<Card className='costs'>
				<CostsFilter onChangeYear={changeYear} currentYear={currentYear} />
				{filteredCosts.length === 0 ? (
					<p className='costs__fallback'>Нет затрат за выбранный год.</p>
				) : (
					filteredCosts.map(cost => (
						<CostItem
							key={cost.id}
							title={cost.title}
							amount={cost.amount}
							date={cost.date}
						/>
					))
				)}
			</Card>
		</div>
	)
}

export default Costs
