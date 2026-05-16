
var tabla = document.getElementById("table-container");
var info = document.getElementById("color-info");
var preview = document.getElementById("preview-box");
var infoRgb = document.getElementById("info-rgb");
var infoHex = document.getElementById("info-hex");

// Paso de 51 genera 6 valores: 0, 51, 102, 153, 204, 255
var paso = 51;
var html = "<table><thead><tr><th>R \\ G</th>";

for (var g = 0; g <= 255; g += paso) {
  html += "<th>" + g + "</th>";
}
html += "</tr></thead><tbody>";

for (var r = 0; r <= 255; r += paso) {
  html += "<tr><th>" + r + "</th>";
  for (var g = 0; g <= 255; g += paso) {
    var color = "rgb(" + r + "," + g + ",128)";
    var hex = "#" + r.toString(16).padStart(2, "0") + g.toString(16).padStart(2, "0") + "80";
    html += '<td><div class="color-cell" style="background:' + color + '" onclick="mostrar(' + r + "," + g + ',128,\'' + hex + '\')"></div></td>';
  }
  html += "</tr>";
}

html += "</tbody></table>";
tabla.innerHTML = html;

function mostrar(r, g, b, hex) {
  preview.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
  infoRgb.innerHTML = "<strong>RGB</strong> " + r + ", " + g + ", " + b;
  infoHex.innerHTML = "<strong>HEX</strong> " + hex.toUpperCase();
  info.classList.remove("hidden");
}