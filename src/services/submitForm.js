import { createAppointment } from "./createNewSchedule.js"

const day = document.querySelector("#dateInput")
const form = document.querySelector("#scheduleForm")
const modalForm = document.querySelector("#modalForm")
const morningClients = document.querySelector("#morningClients")
const afternoonClients = document.querySelector("#afternoonClients")
const nightClients = document.querySelector("#nightClients")

const tutorName = document.getElementById("tutor")
const petName = document.getElementById("petName")
const phoneNumber = document.getElementById("phoneNumber")
const serviceDescription = document.getElementById("serviceDescription")
const dayScheduled = document.getElementById("scheduleDay")
const timeScheduled = document.getElementById("scheduleTime")

async function init() {
    renderAppointmentByDay(day.value)
}

init()

export async function loadAppointments() {
    try {
        const response = await fetch("http://localhost:3333/appointments")

        if(!response.ok) {
            throw new Error("Não foi possível carregar os dados")
        }

        const appointments = await response.json()
        return appointments

    } catch (error) {
        console.log(error)
    }
}

function isTimeTaken(appointments, day, time) {
    return appointments.some((item) => {
        return item.day === day && item.time === time
    })
}

function getPeriod(time) {
    const hour = Number(time.split(":")[0])

    if (hour >= 9 && hour < 12) {
        return "morning"
    } else if (hour >= 13 && hour < 19) {
        return "afternoon"
    } else if (hour >= 19 && hour < 21) {
        return "night"
    } else {
        return null
    }
}

function renderAppointment(appointment) {
    const period = getPeriod(appointment.time)

    if(period === null) {
        return
    }

    const client = document.createElement("div")
    const clientInfo = document.createElement("div")
    const chosenTime = document.createElement("span")
    const animalName = document.createElement("h3")
    const animalOwner = document.createElement("span")
    const service = document.createElement("h5")
    const btn = document.createElement("button")

    client.classList.add("client")
    clientInfo.classList.add("clientInfo")
    chosenTime.classList.add("chosenTimeByClient")
    animalName.classList.add("animalName")
    animalOwner.classList.add("animalOwner")
    service.classList.add("service")
    btn.classList.add("removeAppointment")

    chosenTime.textContent = appointment.time
    animalName.textContent = appointment.pet
    animalOwner.textContent = ` / ${appointment.tutor}`
    service.textContent = appointment.service
    btn.textContent = "Remover agendamento"

    client.appendChild(clientInfo)
    clientInfo.appendChild(chosenTime)
    clientInfo.appendChild(animalName)
    animalName.appendChild(animalOwner)
    client.appendChild(service)
    client.appendChild(btn)

    let list

    if (period === "morning") {
        list = morningClients
    } else if (period === "afternoon") {
        list = afternoonClients
    } else if (period === "night") {
        list = nightClients
    }

    list.appendChild(client)

    btn.addEventListener("click", async () => {
        try {
            const response = await fetch(`http://localhost:3333/appointments/${appointment.id}`, {
                method: "DELETE"
            })

            if(!response.ok) {
                throw new Error("Não foi possível cancelar o agendamento.")
            }

            client.remove()
        } catch (error) {
            alert(error)
        }

    })
}

async function renderAppointmentByDay(day) {
    const appointments = await loadAppointments()
    const filterDay = appointments.filter((item) => item.day === day)

    morningClients.replaceChildren()
    afternoonClients.replaceChildren()
    nightClients.replaceChildren()
    filterDay.forEach(renderAppointment)
}

day.addEventListener("change", () => {
    renderAppointmentByDay(day.value)
})

form.addEventListener("submit", async (event) => {
    event.preventDefault()

    const appointment = {
        tutor: tutorName.value,
        pet: petName.value,
        phone: phoneNumber.value,
        service: serviceDescription.value,
        day: dayScheduled.value,
        time: timeScheduled.value
    }

    const period = getPeriod(appointment.time)

    try {
        const appointments = await loadAppointments()

        if(isTimeTaken(appointments, appointment.day, appointment.time)) {
            alert("Já existe um agendamento nesse dia e horário.")
            return
        }

        if (period === null) {
            alert("Horário fora de funcionamento")
            return
        }

        const saved = await createAppointment(appointment)

        if(saved.day === day.value) {
            renderAppointment(saved)
        }

        tutorName.value = ""
        petName.value = ""
        phoneNumber.value = ""
        serviceDescription.value = ""

        modalForm.classList.remove("displayFlex")
        modalForm.classList.add("displayOff")
    } catch (error) {
        console.log(error)
    }
})