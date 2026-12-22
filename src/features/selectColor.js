import state from "../state.js"

let selectedColor

const selectColor = (targetValue) => {
	selectedColor = state.colors.find((color) => {
		return color.getName() === targetValue   
	})
}

const renderSizeGroups = () => {
	state.getForm().querySelector("[data-render-target='group']").innerHTML = ""

	selectedColor.getMembers().forEach((member) => {
		member.render()	
	});
}

export { selectColor, renderSizeGroups }
