import "./Diagram.css"
import DiagramBar from "./DiagramBar"

const Diagram = props => {
	const dataSetsValues = props.datasets.map(dataset => dataset.value)

	const maxMonthCosts = Math.max(...dataSetsValues)

	return (
		<div className='diagram'>
			{props.datasets.map(dataset => (
				<DiagramBar
					key={dataset.label}
					value={dataset.value}
					maxValue={maxMonthCosts}
					label={dataset.label}
				/>
			))}
		</div>
	)
}

export default Diagram
