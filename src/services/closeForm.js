const overlay = document.querySelector("#modalForm")

overlay.addEventListener("click", (e) => {
    if(e.target === overlay) {
        overlay.classList.add("displayOff")
        overlay.classList.remove("displayFlex")
    }
})