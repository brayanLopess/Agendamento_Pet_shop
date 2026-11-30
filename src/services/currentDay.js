import dayjs from "dayjs"

const dateInput = document.getElementById("dateInput")
dateInput.value = dayjs().format("YYYY-MM-DD")