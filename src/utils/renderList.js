const renderList = (targetSelector, list, emptyMessage) => {
	const target = document.querySelector(targetSelector)

	if(list.length === 0) {
		target.innerHTML = emptyMessage 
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
