//Seleccionar un elemento por su id
/*
let elementoPorId = document.getElementById('p1')
elementoPorId.innerHTML = 'HTML'
elementoPorId.style.backgroundColor = 'black'
elementoPorId.style.color = 'white'
elementoPorId.style.borderRadius = '10px'
elementoPorId.style.textAlign = 'center'
elementoPorId.style.width = '100px'

let elementoPorId2 = document.getElementById('p2')
elementoPorId2.innerHTML = 'CSS'
let elementoPorId3 = document.getElementById('p3')
elementoPorId3.innerHTML = 'JavaScript'

let elementoPorTag = document.getElementsByTagName('p')[1]//colección de elementos
console.log(elementoPorTag)
elementoPorTag.innerHTML = 'DOM'

let elementoPorClase = document.getElementsByClassName('parrafo')
elementoPorClase[2].textContent = 'JavaScript'


let elementoPorId = document.querySelector('#p1')//seleccionar por id y querySelector
elementoPorId.innerHTML = 'HTML'

//let elementoPorClase = document.querySelector('.parrafos')//seleccionar por clase y querySelector
//console.log(elementoPorClase);

let elementoPorClase2 = document.querySelectorAll('.parrafos',  '#p1')//seleccionar por clase y querySelectorAll
//console.log(elementoPorClase2);
elementoPorClase2[1].innerHTML = 'CSS'

let elementoPorEtiqueta = document.querySelectorAll('p')//seleccionar por etiqueta y querySelectorAll
console.log(elementoPorEtiqueta);
elementoPorEtiqueta[2].innerHTML = 'JavaScript'

let elementoPadre = document.querySelector('.padre')//seleccionar el elemento padre
let parrafoCuatro = document.createElement('p')
parrafoCuatro.innerHTML = 'Párrafo 4'
parrafoCuatro.classList.add('parrafos')//agregar una clase al nuevo elemento
parrafoCuatro.setAttribute('id','p4')//agregar un id al nuevo elemento
elementoPadre.appendChild(parrafoCuatro)
let parrafoCero = document.createElement('p')
elementoPadre.insertBefore(parrafoCero, elementoPadre.firstChild)//insertar un elemento antes del primer hijo del elemento padre
// console.log(elementoPorTag);
*/
//let arrayHTML = [...elementoPorTag]; //convertir la colección en un array
//console.log(arrayHTML);
/*let texto = 'Hola, mundo';
const hablar = (texto) => speechSynthesis.speak(new SpeechSynthesisUtterance(texto));
hablar(texto);*/


let elementopadre = document.querySelector('.padre')

 const parrafoCinco = document.createElement('p')
    parrafoCinco.innerHTML = 'Párrafo 5'
    parrafoCinco.classList.add('parrafos')

/*elementopadre.appendChild(parrafoCinco)
parrafoCinco.setAttribute('id','p5')

const parrafoSeis = document.createElement('p')
const textoP6=document.createTextNode('<h1>Párrafo 6</h1>')
parrafoSeis.appendChild(textoP6)
parrafoSeis.classList.add('parrafos')
parrafoSeis.setAttribute('id','p6')

//elementoPadre.appendChild(parrafoSeis)

elemtoPadre.append(parrafoCinco, parrafoSeis)

const parrafocero = document.createElement('p')
parrafocero.innerHTML = 'Párrafo 0'
*/

let parrafoReferencia=document.querySelector('p1')//seleccionar el primer párrafo como referencia para insertar el nuevo párrafo antes de él
//elementopadre.insertBefore(parrafocero, parrafoReferencia,)

const parrafoExtra = document.createElement('p')
parrafoExtra.innerHTML = 'Párrafo Extra'

elementopadre.insertAdjacentElement('beforeend', parrafoExtra)

parrafoCero.remove()//eliminar el párrafo cero