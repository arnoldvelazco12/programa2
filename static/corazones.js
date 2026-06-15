function crearCorazon(){

    const corazon = document.createElement("div");

    corazon.innerHTML = "❤️";

    corazon.classList.add("corazon");

    corazon.style.left =
        Math.random() * window.innerWidth + "px";

    corazon.style.fontSize =
        (20 + Math.random()*30) + "px";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 6000);

}

setInterval(crearCorazon, 300);