
var urlBase = "https://restcountries.com/v3.1/"
var paisesJSON = null

function consumirAPIPaises() {

    var path = "independent?status=true"
    var endPoint = urlBase + path

    fetch(endPoint)
        .then(respuesta => respuesta.json())
        .then(paisesJSON => {

            adicionarDatosCombo(paisesJSON)
            adicionarDatosTabla(paisesJSON)
            this.paisesJSON = paisesJSON
        })

}

function adicionarDatosTabla(paisesJSON) {

    //var tablaPaises = document.getElementById("tablaPaises")
    paisesJSON.forEach(pais => {

        var fila = tablaPaises.tBodies[0].insertRow(-1)

        var columnaNombreComun = fila.insertCell(0)
        var columnaNombreOficial = fila.insertCell(1)
        var columnaCapital = fila.insertCell(2)
        var columnaBandera = fila.insertCell(3)
        var columnaPoblacion = fila.insertCell(4)

        columnaPoblacion.classList.add('centrarTexto')

        var ul = crearElemento('ul')

        pais.capital.forEach(capital => {

            var li = crearTagConTexto('li', capital)
            adicionarTagAContenedor(li, ul)
        });

        var bandera = crearImagen(pais.flags.png, pais.flags.alt)

        columnaNombreComun.innerHTML = pais.name.common
        columnaNombreOficial.innerHTML = pais.name.official
        columnaCapital.appendChild(ul)
        columnaBandera.appendChild(bandera)
        columnaPoblacion.innerHTML = pais.population.toLocaleString()

    });

}

function adicionarDatosCombo(paisesJSON) {

    var comboPaises = document.getElementById("comboPaises")
    comboPaises.addEventListener('change',buscarPais)

    paisesJSON.forEach(pais => {

        var option = crearTagConTexto('option', pais.name.common)
        adicionarTagAContenedor(option,comboPaises)
        
    });



}

function buscarPais() {

    tablaPaises.tBodies[0].innerHTML = ""

    var paisSeleccionado = comboPaises.value
    var paisEncontrado = paisesJSON.find(pais => pais.name.common == paisSeleccionado)

}
