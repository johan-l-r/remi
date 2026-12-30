import Size from "./models/Size.js"

const state = {
	client: "",
	Name: "", 
	reference: "", 

	colors: [], 
	sizes: [
		new Size("xs"), 
		new Size("s"), 
		new Size("m"), 
		new Size("l"), 
		new Size("xl"), 
	], 

	selectedColorName: "",	

	getForm: () => document.querySelector("form"), 
	getRenderTarget: (target) => document.querySelector(`[data-render-target='${target}']`), 
	getSelectedColor: () => state.colors.find((c) => c.getName() === state.selectedColorName), 

	getCurrentStepIndex: () => {
		const index = document.querySelector(".step--active").dataset.stepIndex

		return Number(index)
	}
}

export default state 
