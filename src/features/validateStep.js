import state from "../state.js"

const validateStep = () => {
	const validationsPerStep = [
		{
			isValid: () => {
				const requiredFields = document.querySelectorAll("[required]")

				return Array.from(requiredFields).every((field) => {
					return field.value.trim() !== "" && state.colors.length > 0
				})
			}
		}, 
		{
			// each color must have at least one quantity above zero
			isValid: () => {
				return state.colors.every((color) =>
					color.getMembers().some((group) =>
						Object.values(group.getQuantities()).some((qty) => qty > 0) && state.sizes.length > 0
					)
				)
			}
		}
	]	

	return validationsPerStep[state.getCurrentStepIndex()]?.isValid()
}

const getStepValidity = () => validateStep()

export default getStepValidity
