import "./CostItem.css"
import CostsDate from "./CostDate"
import Card from "../UI/Card"

const CostItem = props => {
	return (
		<Card className='cost-item'>
			<CostsDate date={props.date} />
			<div className='cost-item__description'>
				<h2>{props.title}</h2>
				<div className='cost-item__price'>${props.amount}</div>
			</div>
		</Card>
	)
}

export default CostItem
