const field = document.querySelector(".dateField")
const input = field.querySelector("input")

field.addEventListener("click", () => {
    try {
        input.showPicker()
    } catch{}
})