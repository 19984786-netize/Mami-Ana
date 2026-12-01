
// Crear copos de nieve animados
const contenedor = document.querySelector(".luces");

function crearNieve() {
    const nieve = document.createElement("span");

    nieve.classList.add("nieve");
    nieve.textContent = Math.random() > 0.5 ? "❄" : "✦";

    nieve.style.left = Math.random() * 100 + "vw";
    nieve.style.animationDuration = (5 + Math.random() * 7) + "s";
    nieve.style.fontSize = (10 + Math.random() * 15) + "px";
    nieve.style.opacity = 0.4 + Math.random() * 0.6;

    contenedor.appendChild(nieve);

    setTimeout(() => {
        nieve.remove();
    }, 12000);
}

// Crear nieve continuamente
setInterval(crearNieve, 350);

// Mensaje de bienvenida
console.log("Un regalo especial para Mami Ana ❤️🎄");

function abrirRegalo() {
    const pantalla = document.getElementById("sorpresa");

    pantalla.classList.add("oculta");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
