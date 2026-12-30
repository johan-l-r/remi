import state from "../state.js"

const loadStep = () => {
	const renderFunctions = [
		{
			render: () => {
				state.getRenderTarget("picker").innerHTML = ""

				state.colors.forEach((color) => {
					color.renderPicker()
				})
			}
		}, 
		{
			render: () => {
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
	]

	renderFunctions[state.getCurrentStepIndex() - 1].render()
}

export default loadStep
