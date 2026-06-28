let api =
"https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY";





let resultado =
document.getElementById("resultado");

let fecha =
document.getElementById("fecha");

let cantidad =
document.getElementById("cantidad");

let error =
document.getElementById("error");





function mostrar(datos){

resultado.innerHTML = "";

if(datos.length == undefined){

datos = [datos];

}

for(let i = 0; i < datos.length; i++){

resultado.innerHTML += `

<div class="card">

<img src="${datos[i].url}">

<div class="contenido">

<h2>
${datos[i].title}
</h2>

<p class="fecha">
${datos[i].date}
</p>

<p class="descripcion">
${datos[i].explanation}
</p>

</div>

</div>

`;

}

}





function fotoDia(){

fetch(api)

.then(r => r.json())

.then(datos => {

if(datos.error){

error.innerHTML =
"Error al cargar";

}else{

mostrar(datos);

}

});

}





function buscarFecha(){

error.innerHTML = "";

if(fecha.value == ""){

error.innerHTML =
"Ingrese una fecha";

return;

}

let url =
api +
"&date=" +
fecha.value;

fetch(url)

.then(r => r.json())

.then(datos => {

if(datos.error){

error.innerHTML =
"No se encontro imagen";

}else{

mostrar(datos);

}

});

}





function aleatorias(){

error.innerHTML = "";

let num =
cantidad.value;

if(num == ""){

num = 3;

}

let url =
api +
"&count=" +
num;

fetch(url)

.then(r => r.json())

.then(datos => {

if(datos.error){

error.innerHTML =
"Error";

}else{

mostrar(datos);

}

});

}





document
.getElementById("fotoDia")
.onclick =
fotoDia;

document
.getElementById("buscarFecha")
.onclick =
buscarFecha;

document
.getElementById("buscarRandom")
.onclick =
aleatorias;

fotoDia();