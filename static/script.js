const botonNo = document.getElementById("no");
const botonSi = document.getElementById("si");

const mensaje = document.getElementById("mensaje");

const frases = [
    "¿Segura? 🥺",
    "Piénsalo otra vez 😭",
    "No seas mala 😔",
    "Te invito canchita 🍿",
    "Prometo portarme bien 😇",
    "No puedes atraparme 😂"
];

let contador = 0;

botonNo.addEventListener("mouseover", () => {

    let x = Math.random() * 700;
    let y = Math.random() * 500;

    botonNo.style.left = x + "px";
    botonNo.style.top = y + "px";

    mensaje.innerHTML =
        frases[contador % frases.length];

    contador++;

});

botonSi.addEventListener("click", () => {

    window.location.href = "/acepto";

});