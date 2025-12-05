import Costs from "./components/Costs/Costs"
import NewCost from "./components/Costs/NewCost/NewCost"
import { useState } from "react"

const App = () => {
	const INITIAL_COSTS = [
		{ id: "c1", date: new Date(2023, 5, 12), title: "Book", amount: 15.99 },
		{ id: "c2", date: new Date(2023, 6, 5), title: "Groceries", amount: 45.0 },
		{ id: "c3", date: new Date(2023, 7, 20), title: "Clothes", amount: 89.5 },
		{ id: "c4", date: new Date(2023, 9, 21), title: "Watch	", amount: 90.5 },
		{ id: "c5", date: new Date(2023, 9, 21), title: "Watch	", amount: 90.5 },
		{
			id: "c6",
			date: new Date(2022, 3, 11),
			title: "Headphones",
			amount: 29.99,
		},
		{
			id: "c7",
			date: new Date(2022, 11, 25),
			title: "Keyboard",
			amount: 59.99,
		},
		{ id: "c8", date: new Date(2024, 0, 1), title: "Monitor", amount: 199.99 },
		{ id: "c9", date: new Date(2023, 2, 14), title: "Mouse", amount: 25.49 },
		{ id: "c10", date: new Date(2025, 4, 30), title: "Chair", amount: 150.0 },
		{ id: "c11", date: new Date(2025, 6, 4), title: "Desk", amount: 250.0 },
	]

	const [costs, setCosts] = useState(INITIAL_COSTS)

	const addCostHandler = cost => {
		setCosts(prevCosts => {
			return [cost, ...prevCosts]
		})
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
