import Size from "./models/Size.js"

const state = {
	batch: {
		client: "",
		name: "", 
		reference: "", 
	},

	colors: [], 
	sizes: [
		new Size("xs"), 
		new Size("s"), 
		new Size("m"), 
		new Size("l"), 
		new Size("xl"), 
	], 

	selectedColorName: "",	

	getRenderTarget: (target) => document.querySelector(`[data-render-target='${target}']`), 
	getSelectedColor: () => state.colors.find((c) => c.getName() === state.selectedColorName), 

	getCurrentStepIndex: () => {
		const index = document.querySelector(".step--active").dataset.stepIndex

		return Number(index)
	}, 

	getStepControl: (action) => document.querySelectorAll(`.button--${action}`)
}

export default state 
