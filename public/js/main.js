correo= document.getElementById(correo)

const formulario = document.getElementById("formulario")
addEventListener("submit", (event) => {
    event.preventDefault()

    console.log(correo.value)
}

)