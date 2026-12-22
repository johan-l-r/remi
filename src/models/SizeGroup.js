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
		state.getForm().querySelector("[data-render-target='group']").insertAdjacentHTML(
			"beforeend", 
			`
				<article class="key-value-card">
					<div class="key-value-card__header">
						<h3>${this._name}</h3>
					</div>

					<div class="key-value-card__content">
					</div>
				</article>
			`
		)
	}

	#fillTable = () => {
		state.sizes.forEach((size) => {
			state.getForm().querySelector("[data-render-target='group']").lastElementChild
				.querySelector(".key-value-card__content").insertAdjacentHTML(
				"beforeend",
				`
					<span class="text-center transform-uppercase">${size.getName()}</span>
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

	hasQuantities = () => Object.values(this.#quantities).some((qty) => qty > 0)

	removeQuantity = (sizeName) 		=> delete this.#quantities[sizeName]

	setQuantity = (sizeName, value) => this.#quantities[sizeName] = value

	getQuantity = (sizeName) 				=> this.#quantities[sizeName] ?? 0
	getQuantities = () 							=> this.#quantities
}

export default SizeGroup
