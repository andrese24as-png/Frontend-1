const codigoColor = document.getElementById("codigo-color");
const botonCambiar = document.getElementById("btn-cambiar");

function generarColorHexAleatorio() {
	const numero = Math.floor(Math.random() * 16777215);
	return `#${numero.toString(16).padStart(6, "0")}`;
}

function cambiarColor() {
	const color = generarColorHexAleatorio();
	document.body.style.backgroundColor = color;
	codigoColor.textContent = color;
}

botonCambiar.addEventListener("click", cambiarColor);
cambiarColor();
