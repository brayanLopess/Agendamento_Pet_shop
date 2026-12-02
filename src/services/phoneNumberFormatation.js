const phoneInput = document.getElementById("phoneNumber")

phoneInput.addEventListener("input", () => {
    const digits = phoneInput.value.replace(/\D/g, "").slice(0, 11)

    let formatted = digits

    if (digits.length > 7) {
        formatted = `(${digits.slice(0, 2)}) ${digits.slice(2, 3)} ${digits.slice(3, 7)}-${digits.slice(7)}`
    } else if (digits.length > 3) {
        formatted = `(${digits.slice(0, 2)}) ${digits.slice(2, 3)} ${digits.slice(3)}`
    } else if (digits.length > 2) {
        formatted = `(${digits.slice(0, 2)}) ${digits.slice(2)}`
    } else if (digits.length > 0) {
        formatted = `(${digits}`
    }

    phoneInput.value = formatted
})