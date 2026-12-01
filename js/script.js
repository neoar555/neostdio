// CONFIGURA AQUÍ TU NÚMERO DE WHATSAPP (521 + 10 dígitos)
const NUMERO_WHATSAPP = "5210000000000";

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
    const mensaje = `Hola NeoStudio 👋, te escribo desde tu página web por: *${asunto}*`;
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