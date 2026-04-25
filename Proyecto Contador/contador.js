let cuenta = 0;

function aumentar() {
    cuenta++;
    document.getElementById("numero").innerHTML = cuenta;
    if (cuenta >= 15) {
        document.getElementById("numero").style.color = "red";
    }
}


function disminuir() {
    cuenta--;
    document.getElementById("numero").innerHTML = cuenta;
    if (cuenta < 15) {
        document.getElementById("numero").style.color = "black";
    }
    if (cuenta < 1) {
        cuenta = 0;
        document.getElementById("numero").innerHTML = cuenta;
    }

}

function reiniciar() {
    cuenta = 0;
    document.getElementById("numero").innerHTML = cuenta;
}
