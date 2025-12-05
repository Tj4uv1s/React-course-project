import "./NewCostCancel.css"

const NewCostCancel = props => {
	return (
		<button className='new-cost-cancel-btn' onClick={props.cancelNewCost}>
			Add New Cost
		</button>
	)
}

export default NewCostCancel
