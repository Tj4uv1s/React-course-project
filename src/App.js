import Costs from "./components/Costs/Costs"
import NewCost from "./components/NewCost/NewCost"
import { useState } from "react"

const App = () => {
	const INITIAL_COSTS = [
		{ id: "c1", date: new Date(2023, 5, 12), title: "Book", amount: 15.99 },
		{ id: "c2", date: new Date(2023, 6, 5), title: "Groceries", amount: 45.0 },
		{ id: "c3", date: new Date(2023, 7, 20), title: "Clothes", amount: 89.5 },
		{ id: "c4", date: new Date(2023, 9, 21), title: "Watch	", amount: 90.5 },
	]

	const [costs, setCosts] = useState(INITIAL_COSTS)

	const addCostHandler = cost => {
		setCosts(prevCosts => {
			return [cost, ...prevCosts]
		})

		console.log("after added", costs)
	}

	return (
		<div className='app-container'>
			<h1>React App!</h1>
			<NewCost onAddCost={addCostHandler} />
			<Costs costs={costs}></Costs>
		</div>
	)
}

export default App
