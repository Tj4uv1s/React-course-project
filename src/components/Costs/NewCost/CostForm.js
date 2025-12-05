import React, { useState } from "react"
import "./CostForm.css"

const CostForm = props => {
	const [enteredTitle, setEnteredTitle] = useState("")
	const [enteredAmount, setEnteredAmount] = useState("")
	const [enteredDate, setEnteredDate] = useState("")

	const nameChangeHandler = event => {
		setEnteredTitle(event.target.value)
	}

	const amountChangeHandler = event => {
		setEnteredAmount(event.target.value)
	}

	const dateChangeHandler = event => {
		setEnteredDate(event.target.value)
	}

	const submitHandler = event => {
		event.preventDefault()

		const costData = {
			date: new Date(enteredDate),
			title: enteredTitle,
			amount: +enteredAmount,
		}

		props.onSaveCostData(costData)
		setEnteredTitle("")
		setEnteredAmount("")
		setEnteredDate("")
	}

	return (
		<form onSubmit={submitHandler} className='new-cost__controls'>
			<div className='new-cost__control'>
				<label htmlFor='title'>Name</label>
				<input type='text' value={enteredTitle} onChange={nameChangeHandler} />
			</div>
			<div className='new-cost__control'>
				<label htmlFor='amount'>Amount</label>
				<input
					value={enteredAmount}
					type='number'
					min='0.01'
					step='0.01'
					onChange={amountChangeHandler}
				/>
			</div>
			<div className='new-cost__control'>
				<label htmlFor='date'>Date</label>
				<input
					type='date'
					min='2022-01-01'
					max='2026-12-31'
					onChange={dateChangeHandler}
				/>
			</div>
			<div className='new-cost__actions'>
				<button type='submit'>Add Cost</button>
				<button type='button' onClick={props.onCancel}>
					Cancel
				</button>
			</div>
		</form>
	)
}

export default CostForm
