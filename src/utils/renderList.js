const renderList = (targetSelector, list, meptyMessage) => {
	const target = document.querySelector(targetSelector)

	if(list.length === 0) {
		target.innerHTML = meptyMessage
	} else {
		// clear the list and re-render
		target.innerHTML = ""

		list.forEach((item) => {
			target.insertAdjacentHTML(
				"beforeend", 
				item.renderTag()
			)
		});	
	}
}

export default renderList
