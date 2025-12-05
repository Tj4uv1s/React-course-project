import "./NewCost.css"
import CostForm from "./CostForm"
import NewCostCancel from "./NewCostCancel"
import { useState } from "react"

const NewCost = props => {
	const [isFormVisible, setIsFormVisible] = useState(false)

	const saveCostDataHandler = enteredCostData => {
		if (
			!enteredCostData.title ||
			!enteredCostData.amount ||
			!enteredCostData.date
		) {
			alert("Please fill in all fields!")
			return
		}
		const costData = {
			id: Date.now().toString(),
			...enteredCostData,
		}

		console.log("costData", costData)
		props.onAddCost(costData)
		setIsFormVisible(false)
	}

	const addCostFormHandler = () => {
		setIsFormVisible(true)
	}

	const cancelHandler = () => {
		setIsFormVisible(false)
	}

	return (
		<div className='new-cost'>
			{isFormVisible && (
				<CostForm
					onSaveCostData={saveCostDataHandler}
					onCancel={cancelHandler}
				/>
			)}

			{!isFormVisible && <NewCostCancel cancelNewCost={addCostFormHandler} />}
		</div>
	)
}

export default NewCost
