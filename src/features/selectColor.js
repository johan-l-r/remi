import state from "../state.js"

const selectColor = (name) => state.selectedColorName = name

const renderSizeGroups = () => {
	state.getRenderTarget("group").innerHTML = ""

	const color = state.getSelectedColor()

	// if a size is removed and no color is selected prevents crash 
	if(!color) return 

	color.getMembers().forEach((member) => member.render());
}

export { selectColor, renderSizeGroups }
