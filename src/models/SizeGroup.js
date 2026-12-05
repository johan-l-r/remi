import Group from "./Group.js";
import state from "../state.js"

class SizeGroup extends Group {
	#quantities
	#parentName

	constructor(parentName, name) {
		super(name)

		this.#quantities = {}
		this.#parentName = parentName
	}
	
	#createTable = () => {
		state.getGroupsContainer().insertAdjacentHTML(
			"beforeend", 
			`
				<article class="table">
					<div class="table__header">
						<h3>${this._name}</h3>
					</div>

					<div class="table__content">
					</div>
				</article>
			`
		)
	}

	#fillTable = () => {
		state.sizes.forEach((size) => {
			state.getGroupsContainer().lastElementChild
				.querySelector(".table__content").insertAdjacentHTML(
				"beforeend",
				`
					<span class="text-center text-uppercase">${size.getName()}</span>
					<input 
						type="text" 
						inputmode="numeric" 
						pattern="[0-9]*" 
						value="${this.getQuantity(size.getName())}"
						data-parent="${this.#parentName}"
						data-group="${this._name}"
						data-size="${size.getName()}"
					>
				`
			)
		})		
	}

	render = () => {
		this.#createTable()
		this.#fillTable()
	}

	removeQuantity = (sizeName) 		=> delete this.#quantities[sizeName]

	setQuantity = (sizeName, value) => this.#quantities[sizeName] = value

	getQuantity = (sizeName) 				=> this.#quantities[sizeName] ?? 0
	getQuantities = () 							=> this.#quantities
}

export default SizeGroup
