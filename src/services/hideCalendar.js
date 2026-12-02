const fields = document.querySelectorAll(".dateField, .clock")

fields.forEach((field) => {
    const input = field.querySelector("input")

    field.addEventListener("click", () => {
        try {
            input.showPicker()
        } catch {}
    })
})