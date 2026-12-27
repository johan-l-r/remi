import state from "../state.js"
import Group from "./Group.js"
import SizeGroup from "./SizeGroup.js"		

class Color extends Group {
	#membersToShow

	constructor(name) {
		super(name)

		this._members = [
			new SizeGroup(this._name, "primeras"), 
			new SizeGroup(this._name, "segundas"), 
			new SizeGroup(this._name, "set de tallas"), 
			new SizeGroup(this._name, "muertos"), 
			new SizeGroup(this._name, "cobros"), 
		]

		this.#membersToShow = []
	}

	renderTag = () => {
		return `
			<li class="tag">
				<p class="tag__label">${this._name}</p>

				<button 
					type="button" 
					class="tag__button button--del"
					data-name="${this._name}"
					data-target-list="colors"
				>
					<svg 
						xmlns="http://www.w3.org/2000/svg" 
						viewBox="0 0 24 24" 
						height="16px" 
						width="16px" 
						fill="#2B3A67"
					>
						<path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z"/>
					</svg
				</button>
			</li>
		`
	}

	renderPicker = () => {
		state.getRenderTarget("picker").insertAdjacentHTML(
			"beforeend", 
			`
				<label class="tab" data-value="${this._name}">		
					${this._name}                               			
					<input 
						type="radio" 
						name="selected-color"
						${this._name === state.selectedColorName? "checked" : ""}
					>  			
				</label>                                      			
			`
		)
	}
	renderTable = () => {
		const groups = this._members.filter((group) => group.hasQuantities())

		if(groups.length === 0)
			return

		const sizes = state.sizes
		const quantity = (group, size) => group.getQuantity(size.getName())

		const headerCells = ["Grupo", ...sizes.map((size) => size.getName()), "Total"]
			.map((label) => `<th scope="col" class="table__cell transform-uppercase">${label}</th>`)
			.join("")

		const rows = groups.map((group) => {
			const cells = sizes.map((size) => `<td class="table__cell">${quantity(group, size)}</td>`).join("")
			const rowTotal = sizes.reduce((sum, size) => sum + quantity(group, size), 0)

			return `<tr><th scope="row" class="table__cell table__cell--header">${group.getName()}</th>${cells}<td class="table__cell">${rowTotal}</td></tr>`
		}).join("")

		const sizeTotals = sizes.map((size) =>
			groups.reduce((sum, group) => sum + quantity(group, size), 0)
		)
		const grandTotal = sizeTotals.reduce((sum, total) => sum + total, 0)

		const table = document.createElement("table")
		table.classList.add("table", "card")
		table.dataset.parent = this._name

		table.innerHTML = `
			<thead><tr class="table__cell--header">${headerCells}</tr></thead>
			<tbody>${rows}</tbody>
			<tfoot>
				<tr>
					<th scope="row" class="table__cell table__cell--header">Total</th>
					${sizeTotals.map((total) => `<td class="table__cell">${total}</td>`).join("")}
					<td class="table__cell">${grandTotal}</td>
				</tr>
			</tfoot>
		`

		// textContent because the color name is typed by the user
		table.createCaption().textContent = this._name

		state.getForm().querySelector("[data-render-target='table']").appendChild(table)
	}

	getMembersToShow = () => this.#membersToShow
	setMembersToShow = (value) => this.#membersToShow = [...value]
}

export default Color
