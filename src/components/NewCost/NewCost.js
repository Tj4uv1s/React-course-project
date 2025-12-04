import "./NewCost.css"
import CostForm from "./CostForm"

const NewCost = props => {
	const saveCostDataHandler = enteredCostData => {
		const costData = {
			id: Date.now().toString(),
			...enteredCostData,
		}
		console.log(costData)

		props.onAddCost(costData)
	}

	return (
		<div className='new-cost'>
			<CostForm onSaveCostData={saveCostDataHandler} />
		</div>
	)
}

export default NewCost
