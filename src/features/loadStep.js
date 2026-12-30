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
				const dataInputs = document.querySelectorAll("[data-info]")

				dataInputs.forEach((input) => {
					const label = input.getAttribute("data-info")
					const value = input.value 

					state[label] = value 
					document.querySelector(`[data-render-target="${label}"]`).textContent = value 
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
