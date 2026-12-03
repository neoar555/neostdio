// CONFIGURA AQUÍ TU NÚMERO DE WHATSAPP (521 + 10 dígitos)
const NUMERO_WHATSAPP = "524625297653";

// 1. NAVEGACIÓN ENTRE PANTALLAS (SPA)
function cambiarVista(nombreVista) {
    // Ocultar todas las vistas
    document.querySelectorAll('.vista').forEach(sec => sec.classList.remove('activa'));
    
    // Mostrar la vista elegida
    const vistaDestino = document.getElementById(`vista-${nombreVista}`);
    if (vistaDestino) {
        vistaDestino.classList.add('activa');
    }

    // Actualizar estado activo en el menú
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('activo');
        if (item.getAttribute('data-vista') === nombreVista) {
            item.classList.add('activo');
        }
    });

    // Cerrar menú móvil y dropdown al hacer clic
    document.getElementById('nav-links').classList.remove('abierto');
    document.getElementById('dropdown-menu').classList.remove('mostrar');
    
    // Subir suavemente al inicio de la pantalla
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Menú hamburguesa en celular
document.getElementById('menu-toggle').addEventListener('click', () => {
    document.getElementById('nav-links').classList.toggle('abierto');
});

// Menú desplegable de "Servicios"
function toggleDropdown(event) {
    event.stopPropagation();
    document.getElementById('dropdown-menu').classList.toggle('mostrar');
}

// Cerrar dropdown si se hace clic fuera
window.addEventListener('click', () => {
    document.getElementById('dropdown-menu').classList.remove('mostrar');
});

// 2. CONEXIÓN DIRECTA CON WHATSAPP (NEOMICHI)
function enviarWhatsApp(asunto) {
    const mensaje = `Hola 👋, te escribo desde tu página web por: *${asunto}*`;
    const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}

// 3. NIEVE NAVIDEÑA LIGERA (Optimizadísima para celular)
const canvas = document.getElementById('nieve-canvas');
const ctx = canvas.getContext('2d');
let nieveEncendida = true;
let copos = [];

function redimensionar() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', redimensionar);
redimensionar();

for (let i = 0; i < 40; i++) {
    copos.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.5 + 1,
        velY: Math.random() * 0.9 + 0.3,
        velX: Math.random() * 0.4 - 0.2
    });
}

function dibujarNieve() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (nieveEncendida) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.beginPath();
        for (let c of copos) {
            ctx.moveTo(c.x, c.y);
            ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
            c.y += c.velY;
            c.x += c.velX;
            if (c.y > canvas.height) {
                c.y = -5;
                c.x = Math.random() * canvas.width;
            }
        }
        ctx.fill();
    }
    requestAnimationFrame(dibujarNieve);
}
dibujarNieve();

document.getElementById('btn-nieve').addEventListener('click', () => {
    nieveEncendida = !nieveEncendida;
});

// --------------------------

// 4. CONTROL DE MÚSICA NAVIDEÑA (MP3 LOCAL)
const audioNavidad = document.getElementById('audio-navidad');
const btnMusicaMP3 = document.getElementById('btn-musica-mp3');
const estadoMusicaTexto = document.getElementById('estado-musica');
let musicaIniciada = false;

if (audioNavidad) {
    audioNavidad.volume = 0.35; // Volumen suave al 35% para que no aturda

    function actualizarBotonMusica(reproduciendo) {
        if (reproduciendo) {
            estadoMusicaTexto.textContent = "Música: ON";
            btnMusicaMP3.classList.add('sonando');
        } else {
            estadoMusicaTexto.textContent = "Música: OFF";
            btnMusicaMP3.classList.remove('sonando');
        }
    }

    function toggleMusicaMP3() {
        if (audioNavidad.paused) {
            audioNavidad.play().then(() => {
                musicaIniciada = true;
                actualizarBotonMusica(true);
            }).catch(() => {});
        } else {
            audioNavidad.pause();
            actualizarBotonMusica(false);
        }
    }

    // Arranca automáticamente en el primer toque o clic del usuario en la pantalla
    function activarMusicaPrimerToque() {
        if (!musicaIniciada) {
            audioNavidad.play().then(() => {
                musicaIniciada = true;
                actualizarBotonMusica(true);
            }).catch(() => {});
        }
        document.removeEventListener('click', activarMusicaPrimerToque);
        document.removeEventListener('touchstart', activarMusicaPrimerToque);
    }

    document.addEventListener('click', activarMusicaPrimerToque);
    document.addEventListener('touchstart', activarMusicaPrimerToque);
}



if (audioNavidad) {
    audioNavidad.volume = 0.35;

    function actualizarBotonMusica(reproduciendo) {
        if (reproduciendo) {
            estadoMusicaTexto.textContent = "Música: ON";
            btnMusicaMP3.classList.add('sonando');
        } else {
            estadoMusicaTexto.textContent = "Música: OFF";
            btnMusicaMP3.classList.remove('sonando');
        }
    }

    function intentarReproducir() {
        if (musicaIniciada) return;
        audioNavidad.play().then(() => {
            musicaIniciada = true;
            actualizarBotonMusica(true);
            document.removeEventListener('click', intentarReproducir);
            document.removeEventListener('touchstart', intentarReproducir);
            document.removeEventListener('keydown', intentarReproducir);
        }).catch(() => {
            // El navegador bloqueó el inicio sin clic; esperará al primer toque
            actualizarBotonMusica(false);
        });
    }

    function toggleMusicaMP3() {
        if (audioNavidad.paused) {
            audioNavidad.play().then(() => {
                musicaIniciada = true;
                actualizarBotonMusica(true);
            });
        } else {
            audioNavidad.pause();
            actualizarBotonMusica(false);
        }
    }

    // 1. Intenta sonar desde que carga la página (funciona si el usuario ya interactuó antes con tu web)
    window.addEventListener('DOMContentLoaded', intentarReproducir);

    // 2. Si el navegador lo bloqueó la primera vez, arranca en cuanto toque cualquier parte
    document.addEventListener('click', intentarReproducir);
    document.addEventListener('touchstart', intentarReproducir);
    document.addEventListener('keydown', intentarReproducir);
}

// 5. GENERADOR AUTOMÁTICO DE FOQUITOS NAVIDEÑOS
function crearGuirnaldaNavidad() {
    const contenedor = document.getElementById('guirnalda-luces');
    if (!contenedor) return;

    contenedor.innerHTML = '';
    const colores = ['rojo', 'dorado', 'verde', 'cian'];
    // Calcula 1 foco cada 38px de ancho de pantalla
    const cantidadFocos = Math.floor(window.innerWidth / 38);

    for (let i = 0; i < cantidadFocos; i++) {
        const foco = document.createElement('span');
        foco.classList.add('foquito', colores[i % colores.length]);
        contenedor.appendChild(foco);
    }
}

window.addEventListener('DOMContentLoaded', crearGuirnaldaNavidad);
window.addEventListener('resize', crearGuirnaldaNavidad);