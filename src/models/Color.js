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

	renderButton = () => {
		state.getForm().querySelector("[data-render-target='picker']").insertAdjacentHTML(
			"beforeend", 
			`
				<label class="tab" data-value="${this._name}">		
					${this._name}                               			
					<input type="radio" name="selected-color">  			
				</label>                                      			
			`
		)
	}

	renderTable = () => {
		const container = state.getForm().querySelector("[data-render-target='table']")
		const labels = [ "Grupo" ]

		state.sizes.forEach((s) => labels.push(s.getName()))

		labels.push("Total")

		const table = document.createElement("div")
		table.classList.add("table", "card")

		table.style.gridTemplateRows = `repeat(${this.#membersToShow.length + 1}, auto)`
		table.style.gridTemplateColumns = `repeat(${state.sizes.length + 2}, auto)`

		container.appendChild(table)

		for(let r = 0; r < this.#membersToShow.length + 1; r++) {
			for(let c = 0; c < state.sizes.length + 2; c++) {
				const cell = document.createElement("div")	
				cell.classList.add("table__cell")

				cell.setAttribute("data-row", r + 1)
				cell.setAttribute("data-col", c)

				if(r === 0) {
					cell.classList.add("table__cell--header")
					cell.textContent = labels[c]
				} else if(r > 0) {
					cell.innerHTML = Object.values(this.#membersToShow[r - 1].getQuantities())

					if(c === 0) {
						cell.innerHTML = this.#membersToShow[r - 1].getName()
					}
				}

				table.appendChild(cell)
			}
		}
	}

	getMembersToShow = () => this.#membersToShow
	setMembersToShow = (value) => this.#membersToShow = [...value]
}

export default Color
