import Color from "../models/Color.js"
import Size from "../models/Size.js"
import state from "../state.js"
import { renderSizeGroups } from "../features/selectColor.js"

const listConfig = {
	colors: {
		listName: state.colors, 
		model: Color, 
		targetSelector: "[data-list-name='colors']",
		emptyMessage: "No has agregado colores.", 

		onChange: () => {
			state.getColorSelect().innerHTML = ""
			state.getForm().querySelector(".review-groups").innerHTML = ""

			state.colors.forEach((color) => {
				state.getColorSelect().insertAdjacentHTML(
					"beforeend", 
					color.renderButton()
				)	

				color.renderTable(3)
			})

			state.getGroupsContainer().innerHTML = ""
		}
	},   
	sizes: {
		listName: state.sizes, 
		model: Size, 
		targetSelector: "[data-list-name='sizes']",
		emptyMessage: "No has agregado tallas.", 

		onChange: () => {
			state.getForm().querySelector(".review-groups").innerHTML = ""
			renderSizeGroups()

			state.colors.forEach((color) => {
				color.renderTable(2)
			})
		}
	}
}

export default listConfig
