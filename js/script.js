const hora = new Date().getHours();

let mensaje = "";

if(hora < 12){

    mensaje = "Buenos días";

}
else if(hora < 18){

    mensaje = "Buenas tardes";

}
else{

    mensaje = "Buenas noches";

}

const saludo = document.getElementById("saludo");

if(saludo){
    saludo.innerHTML = mensaje;
}

const imagenes = [

    "imagenes/slider1.jpg",
    "imagenes/slider2.jpg",
    "imagenes/slider3.jpg"

];

let indice = 0;

function mostrarImagen(){

    const imagen = document.getElementById("slider-img");

    if(imagen){
        imagen.src = imagenes[indice];
    }

}

function siguienteImagen(){

    indice++;

    if(indice >= imagenes.length){
        indice = 0;
    }

    mostrarImagen();

}

function anteriorImagen(){

    indice--;

    if(indice < 0){
        indice = imagenes.length - 1;
    }

    mostrarImagen();

}

setInterval(siguienteImagen, 3000);