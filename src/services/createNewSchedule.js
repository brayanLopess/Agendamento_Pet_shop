export async function createAppointment(appointment){
    const response = await fetch("http://localhost:3333/appointments", {
        method: "POST",
        header: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(appointment)
    })

    if(!response.ok) {
        throw new Error("Não foi possível salvar o agendamento")
    }

    return await response.json()
}