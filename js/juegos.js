// CAMBIAR ENTRE JUEGO 1 Y JUEGO 2
function mostrarJuego(tipo, boton) {
    document.querySelectorAll('.panel-juego').forEach(p => p.classList.remove('activo'));
    document.querySelectorAll('.btn-tab-juego').forEach(b => b.classList.remove('activo'));
    
    document.getElementById(`panel-${tipo}`).classList.add('activo');
    boton.classList.add('activo');

    if (tipo === 'memoria') {
        iniciarMemoria();
    } else if (tipo === 'wordle') {
        iniciarWordle();
    }
}

// ==========================================
// JUEGO 1: ATRAPA LOS REGALOS (TÁCTIL + PC)
// ==========================================
const canvasCatch = document.getElementById('canvas-catch');
const ctxCatch = canvasCatch.getContext('2d');

let juegoActivo = false;
let puntos = 0;
let record = localStorage.getItem('neostdio_record_catch') || 0;
let vidas = 3;
let objetos = [];
let frameCount = 0;

document.getElementById('record-catch').textContent = record;

const jugador = {
    x: canvasCatch.width / 2 - 28,
    y: canvasCatch.height - 55,
    ancho: 56,
    alto: 35,
    velocidad: 7
};

// Controles táctiles (deslizar dedo en celular)
canvasCatch.addEventListener('touchmove', (e) => {
    if (!juegoActivo) return;
    const rect = canvasCatch.getBoundingClientRect();
    const touchX = e.touches[0].clientX - rect.left;
    const escala = canvasCatch.width / rect.width;
    jugador.x = (touchX * escala) - jugador.ancho / 2;
    limitarJugador();
});

// Controles con mouse (PC)
canvasCatch.addEventListener('mousemove', (e) => {
    if (!juegoActivo) return;
    const rect = canvasCatch.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    jugador.x = mouseX - jugador.ancho / 2;
    limitarJugador();
});

// Controles con flechas del teclado (PC)
document.addEventListener('keydown', (e) => {
    if (!juegoActivo) return;
    if (e.key === 'ArrowLeft') jugador.x -= 22;
    if (e.key === 'ArrowRight') jugador.x += 22;
    limitarJugador();
});

function limitarJugador() {
    if (jugador.x < 0) jugador.x = 0;
    if (jugador.x + jugador.ancho > canvasCatch.width) {
        jugador.x = canvasCatch.width - jugador.ancho;
    }
}

function iniciarCatch() {
    puntos = 0;
    vidas = 3;
    objetos = [];
    frameCount = 0;
    juegoActivo = true;

    document.getElementById('puntos-catch').textContent = puntos;
    document.getElementById('vidas-catch').textContent = "❤️❤️❤️";
    document.getElementById('overlay-catch').style.display = 'none';

    bucleCatch();
}

function generarObjeto() {
    const rand = Math.random();
    let tipo = { emoji: "🎁", pts: 10, malo: false };
    if (rand > 0.78) {
        tipo = { emoji: "💣", pts: 0, malo: true };
    } else if (rand > 0.62) {
        tipo = { emoji: "⭐", pts: 25, malo: false };
    }

    objetos.push({
        x: Math.random() * (canvasCatch.width - 32),
        y: -30,
        tam: 28,
        vel: 2.6 + (puntos * 0.015), // Aumenta dificultad poco a poco
        ...tipo
    });
}

function bucleCatch() {
    if (!juegoActivo) return;

    ctxCatch.clearRect(0, 0, canvasCatch.width, canvasCatch.height);
    frameCount++;

    if (frameCount % 42 === 0) generarObjeto();

    // Dibujar trineo del jugador
    ctxCatch.font = "34px Arial";
    ctxCatch.fillText("🛷", jugador.x + 8, jugador.y + 28);

    // Actualizar y dibujar objetos
    for (let i = objetos.length - 1; i >= 0; i--) {
        let obj = objetos[i];
        obj.y += obj.vel;

        ctxCatch.font = "28px Arial";
        ctxCatch.fillText(obj.emoji, obj.x, obj.y);

        // Detectar colisión con el trineo
        if (
            obj.y > jugador.y &&
            obj.y < jugador.y + jugador.alto + 10 &&
            obj.x + obj.tam > jugador.x &&
            obj.x < jugador.x + jugador.ancho
        ) {
            if (obj.malo) {
                vidas--;
                document.getElementById('vidas-catch').textContent = "❤️".repeat(Math.max(0, vidas));
                if (vidas <= 0) finalizarCatch();
            } else {
                puntos += obj.pts;
                document.getElementById('puntos-catch').textContent = puntos;
            }
            objetos.splice(i, 1);
            continue;
        }

        // Eliminar si sale por abajo
        if (obj.y > canvasCatch.height + 30) {
            objetos.splice(i, 1);
        }
    }

    requestAnimationFrame(bucleCatch);
}

function finalizarCatch() {
    juegoActivo = false;
    if (puntos > record) {
        record = puntos;
        localStorage.setItem('neostdio_record_catch', record);
        document.getElementById('record-catch').textContent = record;
    }

    document.getElementById('titulo-overlay-catch').textContent = "¡Juego Terminado! 🎄";
    document.getElementById('desc-overlay-catch').textContent = `Lograste ${puntos} puntos. ¿Quieres intentarlo de nuevo?`;
    document.getElementById('overlay-catch').style.display = 'flex';
}

// ==========================================
// JUEGO 2: MEMORIA FESTIVA NEO-STUDIO
// ==========================================
const iconosMemoria = ["🎄", "🎅", "💻", "🎁", "⛄", "🚀"];
let cartasVolteadas = [];
let bloqueoTablero = false;
let intentos = 0;
let paresEncontrados = 0;

function iniciarMemoria() {
    const grid = document.getElementById('grid-memoria');
    grid.innerHTML = '';
    cartasVolteadas = [];
    bloqueoTablero = false;
    intentos = 0;
    paresEncontrados = 0;

    document.getElementById('intentos-memoria').textContent = "0";
    document.getElementById('pares-memoria').textContent = "0 / 6";

    // Duplicar y mezclar cartas
    const baraja = [...iconosMemoria, ...iconosMemoria].sort(() => Math.random() - 0.5);

    baraja.forEach((icono) => {
        const carta = document.createElement('div');
        carta.classList.add('carta-memoria');
        carta.dataset.icono = icono;
        carta.textContent = "❄️";

        carta.addEventListener('click', () => voltearCarta(carta));
        grid.appendChild(carta);
    });
}

function voltearCarta(carta) {
    if (bloqueoTablero || carta.classList.contains('volteada') || carta.classList.contains('acertada')) return;

    carta.classList.add('volteada');
    carta.textContent = carta.dataset.icono;
    cartasVolteadas.push(carta);

    if (cartasVolteadas.length === 2) {
        intentos++;
        document.getElementById('intentos-memoria').textContent = intentos;
        comprobarPar();
    }
}

function comprobarPar() {
    bloqueoTablero = true;
    const [c1, c2] = cartasVolteadas;

    if (c1.dataset.icono === c2.dataset.icono) {
        c1.classList.add('acertada');
        c2.classList.add('acertada');
        paresEncontrados++;
        document.getElementById('pares-memoria').textContent = `${paresEncontrados} / 6`;
        cartasVolteadas = [];
        bloqueoTablero = false;

        if (paresEncontrados === 6) {
            setTimeout(() => {
                alert(`🎉 ¡Felicidades! Completaste la Memoria Navideña de NeoStudio en ${intentos} intentos.`);
            }, 300);
        }
    } else {
        setTimeout(() => {
            c1.classList.remove('volteada');
            c2.classList.remove('volteada');
            c1.textContent = "❄️";
            c2.textContent = "❄️";
            cartasVolteadas = [];
            bloqueoTablero = false;
        }, 750);
    }
}

// ==========================================
// JUEGO 3: NEO-WORDLE NAVIDEÑO (5 LETRAS)
// ==========================================
const PALABRAS_WORDLE = [
    "NIEVE", "SANTA", "LUCES", "ARBOL", "NOCHE",
    "FELIZ", "BELEN", "MAGIA", "CARTA", "COPOS",
    "DULCE", "VELAS", "CENAR", "REDES", "DATOS",
    "ANGEL", "RENOS", "REYES", "MAGOS", "PINOS",
    "AUDIO", "SECAR", "NACER", "ACTAS", "ADIOS",
    "AVION", "ABEJA", "RAYOS", "ALTAR", "FELIZ"
].filter(p => p.length === 5 && /^[A-ZÑ]+$/.test(p));

let palabraSecreta = "";
let filaActual = 0;
let intentoActual = "";
let wordleTerminado = false;

const FILAS_TECLADO = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ñ"],
    ["ENVIAR", "Z", "X", "C", "V", "B", "N", "M", "⌫"]
];

function iniciarWordle() {
    palabraSecreta = PALABRAS_WORDLE[Math.floor(Math.random() * PALABRAS_WORDLE.length)];
    filaActual = 0;
    intentoActual = "";
    wordleTerminado = false;
    document.getElementById('mensaje-wordle').textContent = "🎄 Toca las letras para adivinar";

    // Dibujar tablero 6x5
    const tablero = document.getElementById('tablero-wordle');
    tablero.innerHTML = '';
    for (let f = 0; f < 6; f++) {
        const fila = document.createElement('div');
        fila.classList.add('fila-wordle');
        for (let c = 0; c < 5; c++) {
            const celda = document.createElement('div');
            celda.classList.add('celda-wordle');
            celda.id = `celda-${f}-${c}`;
            fila.appendChild(celda);
        }
        tablero.appendChild(fila);
    }

    // Dibujar teclado táctil
    const teclado = document.getElementById('teclado-wordle');
    teclado.innerHTML = '';
    FILAS_TECLADO.forEach(filaLetras => {
        const filaDiv = document.createElement('div');
        filaDiv.classList.add('fila-teclado');
        filaLetras.forEach(tecla => {
            const btn = document.createElement('button');
            btn.classList.add('tecla-btn');
            if (tecla === "ENVIAR" || tecla === "⌫") btn.classList.add('ancha');
            btn.textContent = tecla;
            btn.dataset.tecla = tecla;
            btn.addEventListener('click', () => manejarTeclaWordle(tecla));
            filaDiv.appendChild(btn);
        });
        teclado.appendChild(filaDiv);
    });
}

function manejarTeclaWordle(tecla) {
    if (wordleTerminado) return;

    if (tecla === "⌫" || tecla === "BACKSPACE") {
        if (intentoActual.length > 0) {
            intentoActual = intentoActual.slice(0, -1);
            actualizarFilaWordle();
        }
        return;
    }

    if (tecla === "ENVIAR" || tecla === "ENTER") {
        if (intentoActual.length < 5) {
            mostrarMensajeWordle("⚠️ Faltan letras (deben ser 5)");
            return;
        }
        evaluarIntentoWordle();
        return;
    }

    if (/^[A-ZÑ]$/.test(tecla) && intentoActual.length < 5) {
        intentoActual += tecla;
        actualizarFilaWordle();
    }
}

function actualizarFilaWordle() {
    for (let c = 0; c < 5; c++) {
        const celda = document.getElementById(`celda-${filaActual}-${c}`);
        const letra = intentoActual[c] || "";
        celda.textContent = letra;
        if (letra) {
            celda.classList.add('llena');
        } else {
            celda.classList.remove('llena');
        }
    }
}

function evaluarIntentoWordle() {
    const secretaArr = palabraSecreta.split('');
    const intentoArr = intentoActual.split('');
    const estados = Array(5).fill('ausente');

    // 1. Marcar letras exactas (verde)
    for (let i = 0; i < 5; i++) {
        if (intentoArr[i] === secretaArr[i]) {
            estados[i] = 'correcta';
            secretaArr[i] = null;
        }
    }

    // 2. Marcar letras presentes en otra posición (dorado)
    for (let i = 0; i < 5; i++) {
        if (estados[i] === 'correcta') continue;
        const idx = secretaArr.indexOf(intentoArr[i]);
        if (idx !== -1) {
            estados[i] = 'presente';
            secretaArr[idx] = null;
        }
    }

    // Pintar celdas y actualizar teclas
    for (let i = 0; i < 5; i++) {
        const celda = document.getElementById(`celda-${filaActual}-${i}`);
        celda.classList.add(estados[i]);

        const btnTecla = document.querySelector(`.tecla-btn[data-tecla="${intentoArr[i]}"]`);
        if (btnTecla) {
            if (estados[i] === 'correcta') {
                btnTecla.classList.remove('presente', 'ausente');
                btnTecla.classList.add('correcta');
            } else if (estados[i] === 'presente' && !btnTecla.classList.contains('correcta')) {
                btnTecla.classList.add('presente');
            } else if (estados[i] === 'ausente' && !btnTecla.classList.contains('correcta') && !btnTecla.classList.contains('presente')) {
                btnTecla.classList.add('ausente');
            }
        }
    }

    if (intentoActual === palabraSecreta) {
        wordleTerminado = true;
        mostrarMensajeWordle(`🎉 ¡Adivinaste! Era "${palabraSecreta}"`);
        return;
    }

    filaActual++;
    intentoActual = "";

    if (filaActual >= 6) {
        wordleTerminado = true;
        mostrarMensajeWordle(`❄️ Se acabaron los intentos. Era "${palabraSecreta}"`);
    }
}

function mostrarMensajeWordle(texto) {
    document.getElementById('mensaje-wordle').textContent = texto;
}

// Soporte para teclado físico en computadora
document.addEventListener('keydown', (e) => {
    const panelWordle = document.getElementById('panel-wordle');
    if (!panelWordle || !panelWordle.classList.contains('activo')) return;
    
    const key = e.key.toUpperCase();
    if (key === "ENTER" || key === "BACKSPACE" || /^[A-ZÑ]$/.test(key)) {
        manejarTeclaWordle(key);
    }
});