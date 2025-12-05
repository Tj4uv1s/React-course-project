import "./Costs.css"
import Card from "../UI/Card"
import CostsFilter from "./CostsFilter/CostsFilter"
import CostList from "./CostList/CostList"
import CostDiagram from "./NewCost/CostsDiagram"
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
				<CostDiagram costs={filteredCosts} />
				<CostList costs={filteredCosts} />
			</Card>
		</div>
	)
}

export default Costs
