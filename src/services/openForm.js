const modalForm = document.querySelector("#modalForm")
const btn = document.querySelector("#newScheduleBtn")

btn.addEventListener("click", () => {
    modalForm.classList.remove("displayOff")
    modalForm.classList.add("displayFlex")
})