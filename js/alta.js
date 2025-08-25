function representarTablaPerfumes(){
    var plantillaHBS = document.getElementById('plantilla-tabla-perfumes').innerHTML

    var template = Handlebars.compile(plantillaHBS)

    var tabla = template({productos:productos})

    document.querySelector('table').innerHTML=tabla

}

function agregar(e){
    e.preventDefault()

    var refNombre = document.getElementById('nombre')
    var refPrecio = document.getElementById('precio')
    var refStock = document.getElementById('stock')
    var refMarca = document.getElementById('marca')
    var refContenido = document.getElementById('contenido')
    var refCategoria = document.getElementById('categoria')
    var refDetalles = document.getElementById('detalles')
    var refFoto = document.getElementById('foto')
    var refEnvio = document.getElementById('envio')

    var nombre = refNombre.value
    var precio = refPrecio.value
    var stock = refStock.value
    var marca = refMarca.value
    var contenido = refContenido.value
    var categoria = refCategoria.value
    var detalles = refDetalles.value
    var foto = refFoto.value
    var envio = refEnvio.checked


    var producto = {
        nombre: nombre,
        precio : precio,
        stock: stock,
        marca: marca,
        contenido: contenido,
        categoria: categoria,
        detalles: detalles,
        foto: foto,
        envio: envio
    }

    console.log(producto)
    productos.push(producto)

    representarTablaPerfumes()

    refNombre.value = ''
    refPrecio.value = ''
    refStock.value = ''
    refMarca.value = ''
    refContenido.value = ''
    refCategoria.value = ''
    refDetalles.value = ''
    refFoto.value = ''
    refEnvio.checked = ''

    


}

function start(){
    representarTablaPerfumes()
}

window.onload=start