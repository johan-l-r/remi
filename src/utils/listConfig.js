import Color from "../models/Color.js"
import Size from "../models/Size.js"
import { renderSizeGroups } from "../features/selectColor.js"
import state from "../state.js"

const listConfig = {
	colors: {
		listName: state.colors, 
		model: Color, 
		targetSelector: "[data-render-target='colors']",
		emptyMessage: "No has agregado colores.", 

		onChange: () => {
			if(!state.getSelectedColor()) {
				state.selectedColorName = null
				state.getRenderTarget("group").innerHTML = ""
			}
		}
	},   
	sizes: {
		listName: state.sizes, 
		model: Size, 
		targetSelector: "[data-render-target='sizes']",
		emptyMessage: "No has agregado tallas.", 

		onChange: () => {
			renderSizeGroups()
		}
	}
}

export default listConfig
