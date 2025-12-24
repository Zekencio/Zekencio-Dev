function copiarTexto(){
    const texto = document.getElementById("miEmail").innerText

    navigator.clipboard.writeText(texto).then(() => {
        alert("Se copió el correo al portapapeles")
    }).catch(err => {
        alert("Algo salió mal al copiar el texto...")
        console.error("Se produjo un error al copiar texto. ", err)
    })
}

