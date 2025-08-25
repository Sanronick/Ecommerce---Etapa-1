
let botonMenu = document.querySelector('nav span');
let listaMenu = document.querySelector('nav ul');

botonMenu.onclick = function(){
    listaMenu.classList.toggle("show");
}