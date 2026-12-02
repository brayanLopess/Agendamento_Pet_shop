import dayjs from "dayjs"

// const dateInput = document.getElementById("dateInput")
// dateInput.value = dayjs().format("YYYY-MM-DD")

const dateAndTimeInputs = document.querySelectorAll(".dateField")
const hour = document.getElementById("scheduleTime")
hour.value = dayjs().format("HH:mm")

dateAndTimeInputs.forEach((dateAndTime) => {
    const input = dateAndTime.querySelector("input")
    input.value = dayjs().format("YYYY-MM-DD")
})