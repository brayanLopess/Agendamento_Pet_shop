import { createAppointment } from "./createNewSchedule.js"

const form = document.querySelector("#scheduleForm")
const modalForm = document.querySelector("#modalForm")

async function loadAppointments() {
    try {
        const response = await fetch("http://localhost:3333/appointments")

        if(!response.ok) {
            throw new Error("Não foi possível carregar os dados")
        }

        const appointments = await response.json()
        console.log(appointments)

    } catch (error) {
        console.log(error)
    }
}

form.addEventListener("submit", async (event) => {
    event.preventDefault()

    const tutorName = document.getElementById("tutor")
    const petName = document.getElementById("petName")
    const phoneNumber = document.getElementById("phoneNumber")
    const serviceDescription = document.getElementById("serviceDescription")
    const dayScheduled = document.getElementById("scheduleDay")
    const timeScheduled = document.getElementById("scheduleTime")

    const appointment = {
        tutor: tutorName.value,
        pet: petName.value,
        phone: phoneNumber.value,
        service: serviceDescription.value,
        day: dayScheduled.value,
        time: timeScheduled.value
    }

    try {
        await createAppointment(appointment)
        form.reset()
        await loadAppointments()

        modalForm.classList.add("displayOff")
    } catch (error) {
        console.log(error)
    }
})