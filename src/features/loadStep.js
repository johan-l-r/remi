import state from "../state.js"

const loadFunctions = {
	1: () => {
		state.getRenderTarget("picker").innerHTML = ""

		state.colors.forEach((color) => {
			color.renderPicker()
		})
	}, 
	2: () => {
		Object.entries(state.batch).forEach(([label, value]) => {
			const output = document.querySelector(`[data-render-target="${label}"]`)
			if(output) output.textContent = value 
		})

		state.getRenderTarget("table").innerHTML = ""

		state.colors.forEach((color) => {
			color.renderTable()
		})
	}
}

const loadStep = () => loadFunctions[state.getCurrentStepIndex()]?.()

export default loadStep
