
// ========================================
// POP COLORS
// Generador interactivo de paletas
// ========================================

// Elementos del HTML

const boton = document.getElementById("generar");
const cantidad = document.getElementById("cantidad");
const paleta = document.getElementById("paleta");
const formato = document.getElementById("formato");
const copiarPaleta = document.getElementById("copiarPaleta");
const mensaje = document.getElementById("mensaje");
const pintor = document.getElementById("pintor");
const botonLike = document.getElementById("meGusta");
const contadorLikes = document.getElementById("contadorLikes");
// Guardar colores favoritos
let favoritos = JSON.parse(
    localStorage.getItem("favoritos") || "[]"
);


// ========================================
// GENERAR PALETA
// ========================================

boton.addEventListener("click", function () {

    const tarjetasAnteriores = Array.from(paleta.children);

    paleta.innerHTML = "";
    mensaje.textContent = "";

    for (let i = 0; i < Number(cantidad.value); i++) {

        // Conservar colores bloqueados

        if (tarjetasAnteriores[i]?.classList.contains("bloqueada")) {
            paleta.appendChild(tarjetasAnteriores[i]);
            continue;
        }

        // Generar valores RGB aleatorios

        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);

        // Formato RGB

        const rgb = `rgb(${r}, ${g}, ${b})`;

        // Formato HEX

        const hex = "#" + [r, g, b]
            .map(x => x.toString(16).padStart(2, "0"))
            .join("").toUpperCase();

        // Formato HSL

        const hsl = convertirHSL(r, g, b);

        // Crear tarjeta

        const tarjeta = document.createElement("div");

        tarjeta.className = "tarjeta";

        tarjeta.dataset.hex = hex;
        tarjeta.dataset.rgb = rgb;
        tarjeta.dataset.hsl = hsl;

        tarjeta.innerHTML = `
            <div class="color" style="background-color: ${hex}"></div>

            <p>HEX: ${hex}</p>
            <p>RGB: ${rgb}</p>
            <p>HSL: ${hsl}</p>

            <button class="candado"
                aria-label="Bloquear color ${hex}"
                aria-pressed="false">
                🔓
            </button>

            <button class="copiarColor"
                aria-label="Copiar color ${hex}">
                📋 Copiar color
            </button>
            <button class="favorito"
    aria-label="Guardar color ${hex} en favoritos"
    aria-pressed="false">
    🤍
</button>
        `;


        // ========================================
        // BLOQUEAR Y DESBLOQUEAR COLOR
        // ========================================

        const candado = tarjeta.querySelector(".candado");

        candado.addEventListener("click", function () {

            tarjeta.classList.toggle("bloqueada");

            const bloqueada =
                tarjeta.classList.contains("bloqueada");

            candado.textContent = bloqueada ? "🔒" : "🔓";

            candado.setAttribute("aria-pressed", bloqueada);

            candado.setAttribute(
                "aria-label",
                bloqueada
                    ? "Desbloquear color " + hex
                    : "Bloquear color " + hex
            );

        });


        // ========================================
        // COPIAR COLOR INDIVIDUAL
        // ========================================

        const copiarColor = tarjeta.querySelector(".copiarColor");

        copiarColor.addEventListener("click", async function () {

            const formatoElegido = formato.value;

            const codigo = tarjeta.dataset[formatoElegido];

            try {

                await navigator.clipboard.writeText(codigo);

                mensaje.textContent = "¡Color copiado: " + codigo;

            } catch (error) {

                mensaje.textContent = "No se pudo copiar el color";

            }

        });
// GUARDAR COLORES FAVORITOS

const favorito = tarjeta.querySelector(".favorito");

function actualizarFavorito() {

    const guardado = favoritos.includes(hex);

    favorito.textContent = guardado ? "❤️" : "🤍";

    favorito.setAttribute("aria-pressed", guardado);

    favorito.setAttribute(
        "aria-label",
        guardado
            ? "Quitar color " + hex + " de favoritos"
            : "Guardar color " + hex + " en favoritos"
    );

}

actualizarFavorito();

favorito.addEventListener("click", function () {

    if (favoritos.includes(hex)) {

        favoritos = favoritos.filter(color => color !== hex);

        mensaje.textContent = "Color eliminado de favoritos";

    } else {

        favoritos.push(hex);

        mensaje.textContent = "¡Color guardado en favoritos!";

    }

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    actualizarFavorito();

mostrarFavoritos();

    actualizarFavorito();

});
        paleta.appendChild(tarjeta);

    }

});


// ========================================
// CONVERTIR RGB A HSL
// ========================================

function convertirHSL(r, g, b) {

    r /= 255;
    g /= 255;
    b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;

    let h = 0;
    let s = 0;
    let l = (max + min) / 2;

    if (d !== 0) {

        s = d / (1 - Math.abs(2 * l - 1));

        switch (max) {

            case r:
                h = ((g - b) / d + 6) % 6;
                break;

            case g:
                h = (b - r) / d + 2;
                break;

            case b:
                h = (r - g) / d + 4;
                break;

        }

        h *= 60;

    }

    return `hsl(${h.toFixed(1)}, ${(s * 100).toFixed(1)}%, ${(l * 100).toFixed(1)}%)`;

}


// ========================================
// COPIAR PALETA COMPLETA
// ========================================

copiarPaleta.addEventListener("click", async function () {

    const tarjetas = document.querySelectorAll("#paleta .tarjeta");

    if (tarjetas.length === 0) {

        mensaje.textContent = "Primero genera una paleta";

        return;

    }

    const formatoElegido = formato.value;

    const colores = Array.from(tarjetas).map(function (tarjeta) {

        return tarjeta.dataset[formatoElegido];

    });

    try {

        await navigator.clipboard.writeText(colores.join("\n"));

        mensaje.textContent = "¡Paleta copiada correctamente!";

    } catch (error) {

        mensaje.textContent = "No se pudo copiar la paleta";

    }

});


// ========================================
// ANIMACIÓN DEL PINTOR
// ========================================

boton.addEventListener("click", function () {

    pintor.hidden = false;

    if (typeof gsap === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(pintor, {

        opacity: 0,
        scale: 0,
        y: 100

    }, {

        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        ease: "back.out(1.7)"

    });

});


// ========================================
// LANZAR MANCHAS DE PINTURA
// ========================================

pintor.addEventListener("click", function () {

    if (typeof gsap === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const colores = document.querySelectorAll(".color");

    gsap.to(pintor, {

        rotation: -15,
        duration: 0.2,
        yoyo: true,
        repeat: 1

    });

    colores.forEach(function (color) {

        const mancha = document.createElement("div");

        mancha.className = "mancha";

        mancha.style.backgroundColor =
            getComputedStyle(color).backgroundColor;

        const posicion = pintor.getBoundingClientRect();

        mancha.style.left =
            posicion.left + posicion.width / 2 + "px";

        mancha.style.top =
            posicion.top + posicion.height / 2 + "px";

        document.body.appendChild(mancha);

        gsap.to(mancha, {

            x: (Math.random() - 0.5) * window.innerWidth,
            y: (Math.random() - 0.5) * window.innerHeight,
            scale: 4,
            rotation: Math.random() * 360,
            opacity: 0,
            duration: 1.5,
            ease: "power2.out",

            onComplete: function () {

                mancha.remove();

            }

        });

    });

});


// ========================================
// BOTÓN ME GUSTA
// ========================================

let likes = 0;

botonLike.addEventListener("click", function () {

    if (likes === 0) {

        likes = 1;

    } else {

        likes = 0;

    }

    contadorLikes.textContent = likes;

    botonLike.classList.toggle("activo", likes === 1);

    botonLike.setAttribute("aria-pressed", likes === 1);

});
// ========================================
// DESCARGAR PALETA
// ========================================

const descargarPaleta = document.getElementById("descargarPaleta");

descargarPaleta.addEventListener("click", function () {

    const tarjetas = document.querySelectorAll("#paleta .tarjeta");

    if (tarjetas.length === 0) {
        mensaje.textContent = "Primero genera una paleta";
        return;
    }

    const formatoElegido = formato.value;

    const colores = Array.from(tarjetas).map(function (tarjeta) {
        return tarjeta.dataset[formatoElegido];
    });

    const contenido = colores.join("\n");

    const archivo = new Blob([contenido], {
        type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(archivo);

    const enlace = document.createElement("a");

    enlace.href = url;

    enlace.download = "PopColors-" + formatoElegido + ".txt";

    document.body.appendChild(enlace);

    enlace.click();

    enlace.remove();

    setTimeout(function () {
        URL.revokeObjectURL(url);
    }, 1000);

    mensaje.textContent = "¡Descarga iniciada!";

});
// ========================================
// MOSTRAR COLORES FAVORITOS
// ========================================

function mostrarFavoritos() {

    const lista = document.getElementById("listaFavoritos");

    lista.innerHTML = "";

    favoritos.forEach(function (hex) {

        const tarjeta = document.createElement("div");

        tarjeta.className = "tarjetaFavorita";

        tarjeta.innerHTML = `
            <div class="colorFavorito"
                style="background-color: ${hex}">
            </div>

            <p>${hex}</p>

            <button class="copiarFavorito">
                📋 Copiar
            </button>
            <button class="favorito quitarFavorito"
    aria-label="Quitar color ${hex} de favoritos"
    aria-pressed="true">
    ❤️
</button>
        `;

        tarjeta.querySelector(".copiarFavorito")
            .addEventListener("click", async function () {

                await navigator.clipboard.writeText(hex);

                mensaje.textContent = "¡Color copiado!";

            });

// Quitar color de favoritos

tarjeta.querySelector(".quitarFavorito")
    .addEventListener("click", function () {

        favoritos = favoritos.filter(color => color !== hex);

        localStorage.setItem(
            "favoritos",
            JSON.stringify(favoritos)
        );

        document.querySelectorAll("#paleta .tarjeta")
            .forEach(function (tarjetaPaleta) {

                if (tarjetaPaleta.dataset.hex === hex) {

                    const corazon = tarjetaPaleta.querySelector(".favorito");

                    corazon.textContent = "🤍";

                    corazon.setAttribute("aria-pressed", "false");

                    corazon.setAttribute(
                        "aria-label",
                        "Guardar color " + hex + " en favoritos"
                    );

                }

            });

        mensaje.textContent = "Color eliminado de favoritos";

        mostrarFavoritos();

    });

        lista.appendChild(tarjeta);

    });

}

mostrarFavoritos();

/* Contraste accesible de botones */

