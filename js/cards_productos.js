function representarPerfumes(){
    var plantillaHBS = document.getElementById('plantilla-cards-perfumes').innerHTML

    var template = Handlebars.compile(plantillaHBS)

    var cards = template({productos:productos})

    document.querySelector('.section-cards-body').innerHTML=cards

}

function start(){
    representarPerfumes()
}

window.onload=start