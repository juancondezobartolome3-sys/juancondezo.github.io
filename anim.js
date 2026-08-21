// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

window.addEventListener("load", function () {

  audio.play().then(function () {
    console.log("La canción empezó");
  }).catch(function () {
    console.log("El navegador bloqueó el autoplay");
  });

});
function iniciarFlores() {

  var flores = document.querySelectorAll(".flower");

  flores.forEach(function(flor, index) {

    flor.style.animationDelay = (index * 0.5) + "s";

  });

}
audio.addEventListener("play", function() {
  iniciarFlores();
});

var tiemposFlores = [
  0,
  0.8,
  1.6,
  2.5,
  3.4,
  4.3
];

function revisarFlores() {

  var tiempo = audio.currentTime;
  var flores = document.querySelectorAll(".flower");

  for (var i = 0; i < tiemposFlores.length; i++) {

    if (tiempo >= tiemposFlores[i]) {
      flores[i].classList.add("flor-visible");
    }

  }

}

setInterval(revisarFlores, 50);
// INTENTO MODIFICAR COLORES 
var ultimoColor = "";
var timerTransicion = null;

function cambiarColorFlores() {
  if (!audio || audio.paused) return;

  var tiempo = audio.currentTime;
  var nuevoColor = "";

if (tiempo < 40) {
  nuevoColor = "morado";
} else if (tiempo < 42) {
  nuevoColor = "ross";
} else if (tiempo < 55) {
  nuevoColor = "azul";
} 
// --- CAMBIOS CADA 10 SEGUNDOS (55s a 185s) ---
else if (tiempo < 65) {
  nuevoColor = "rojo";
} else if (tiempo < 75) {
  nuevoColor = "blanco";
} else if (tiempo < 85) {
  nuevoColor = "amarillo";
} else if (tiempo < 95) {
  nuevoColor = "turquesa";
} else if (tiempo < 105) {
  nuevoColor = "magenta";
} else if (tiempo < 115) {
  nuevoColor = "dorado";
} else if (tiempo < 125) {
  nuevoColor = "naranja";
} 
// --- REPETICIÓN DEL CICLO ---
else if (tiempo < 135) {
  nuevoColor = "rojo";
} else if (tiempo < 145) {
  nuevoColor = "blanco";
} else if (tiempo < 155) {
  nuevoColor = "amarillo";
} else if (tiempo < 165) {
  nuevoColor = "turquesa";
} else if (tiempo < 175) {
  nuevoColor = "magenta";
} else if (tiempo < 185) {
  nuevoColor = "dorado";
} else {
  nuevoColor = "ross"; /* Cierre final */
}

  if (nuevoColor !== ultimoColor) {
    ultimoColor = nuevoColor;

    if (timerTransicion) clearTimeout(timerTransicion);

    var flores = document.querySelectorAll(".flower");

    // 1. Apagar
    flores.forEach(function(flor) {
      flor.classList.add("cambiando-color");
    });

    // 2. Cambiar pétalos y solo la MITAD de las luces
    timerTransicion = setTimeout(function() {
      var hojas = document.querySelectorAll(".flower__leaf");
      // Selecciona unicamente las partículas impares (la mitad)
      var lucesImpares = document.querySelectorAll(".flower__light:nth-child(odd)");

      // Cambiar fondo de las hojas
      hojas.forEach(function(hoja) {
  if (nuevoColor === "rojo") {
    hoja.style.background = "linear-gradient(to bottom, #ff5c78, #d90429 65%, #8d0010)";
  } else if (nuevoColor === "ross") {
    hoja.style.background = "linear-gradient(to bottom, #f43f5e, #e11d48 65%, #4c0519)";
  } else if (nuevoColor === "morado") {
    hoja.style.background = "linear-gradient(to bottom, #d8b4fe, #9333ea 65%, #581c87)";
  } else if (nuevoColor === "azul") {
    hoja.style.background = "linear-gradient(to bottom, #38bdf8, #1d4ed8 65%, #090d16)";
  } else if (nuevoColor === "blanco") {
    hoja.style.background = "linear-gradient(to bottom, #ffffff, #e2e8f0 65%, #1e293b)";
  } 
  // --- NUEVOS COLORES ---
  else if (nuevoColor === "amarillo") {
    /* Amarillo cálido / Girasol radiante */
    hoja.style.background = "linear-gradient(to bottom, #fef08a, #eab308 65%, #713f12)";
  } else if (nuevoColor === "naranja") {
    /* Naranja atardecer / Fuego */
    hoja.style.background = "linear-gradient(to bottom, #ffedd5, #f97316 65%, #7c2d12)";
  } else if (nuevoColor === "turquesa") {
    /* Mágico neón / Menta brillante */
    hoja.style.background = "linear-gradient(to bottom, #99f6e4, #0d9488 65%, #042f2e)";
  } else if (nuevoColor === "esmeralda") {
    /* Verde Místico / Flor encantada */
    hoja.style.background = "linear-gradient(to bottom, #a7f3d0, #10b981 65%, #064e3b)";
  } else if (nuevoColor === "dorado") {
    /* Dorado elegante y opulento */
    hoja.style.background = "linear-gradient(to bottom, #fef3c7, #d97706 65%, #451a03)";
  } else if (nuevoColor === "magenta") {
    /* Fucsia / Neón magenta intenso */
    hoja.style.background = "linear-gradient(to bottom, #fbcfe8, #db2777 65%, #500724)";
  }
});

      
      lucesImpares.forEach(function(luz) {
  if (nuevoColor === "rojo") {
    luz.style.backgroundColor = "#ff5c78";
    luz.style.boxShadow = "0 0 1vmin #ff5c78";
  } else if (nuevoColor === "ross") {
    luz.style.backgroundColor = "#f43f5e";
    luz.style.boxShadow = "0 0 1vmin #f43f5e";
  } else if (nuevoColor === "morado") {
    luz.style.backgroundColor = "#d8b4fe";
    luz.style.boxShadow = "0 0 1vmin #d8b4fe";
  } else if (nuevoColor === "azul") {
    luz.style.backgroundColor = "#38bdf8";
    luz.style.boxShadow = "0 0 1vmin #38bdf8";
  } else if (nuevoColor === "blanco") {
    luz.style.backgroundColor = "#ffffff";
    luz.style.boxShadow = "0 0 1vmin #ffffff";
  } else if (nuevoColor === "amarillo") {
    luz.style.backgroundColor = "#fde047";
    luz.style.boxShadow = "0 0 1vmin #fde047";
  } else if (nuevoColor === "naranja") {
    luz.style.backgroundColor = "#fb923c";
    luz.style.boxShadow = "0 0 1vmin #fb923c";
  } else if (nuevoColor === "turquesa") {
    luz.style.backgroundColor = "#2dd4bf";
    luz.style.boxShadow = "0 0 1vmin #2dd4bf";
  } else if (nuevoColor === "esmeralda") {
    luz.style.backgroundColor = "#34d399";
    luz.style.boxShadow = "0 0 1vmin #34d399";
  } else if (nuevoColor === "dorado") {
    luz.style.backgroundColor = "#fbbf24";
    luz.style.boxShadow = "0 0 1vmin #fbbf24";
  } else if (nuevoColor === "magenta") {
    luz.style.backgroundColor = "#f472b6";
    luz.style.boxShadow = "0 0 1vmin #f472b6";
  }
});

      // 3. Encender de nuevo
      flores.forEach(function(flor) {
        flor.classList.remove("cambiando-color");
      });

    }, 900);
  }
}

setInterval(cambiarColorFlores, 250);
//contiene cada línea y su tiempo 

var lyricsData = [
  { text: "Kerosene, dopamine, chemical induced", time: 13 },
  { text: "Fantasy and fame, yeah, the things we choose", time: 16.8 },
  { text: "Show me hate, show me love, make me bulletproof", time: 20 },
  { text: "Yeah, we call this thing normal", time: 23 },
  { text: "Run away out of sight, don't know what I want", time: 26.5 },
  { text: "Wish I had a minute just to turn me off", time: 29 },
  { text: "Kerosene, dopamine, what I gotta do", time: 32.7 },
  { text: "Yeah, we call this thing normal", time: 35.3 },
  { text: "Heavy's the head when you chasin' true", time: 39 },
  { text: "Will you color me red? Will you color me blue?", time: 42.2 },
  { text: "Two sides of a coin and they both ain't true", time: 45.5 },
  { text: "Is it different for me? Is it different for you?", time: 48.5 },
  { text: "Got me feelin' things unusual", time: 52.7 },
  { text: "And I live them all", time: 56.3 },
  { text: "Got me and my feelings up on this wall", time: 59 },
  { text: "And my knees-ees", time: 63 },
  { text: "Kerosene, dopamine, chemical induced", time: 65 },
  { text: "Fantasy and fame, yeah, the things we choose", time: 68 },
  { text: "Show me hate, show me love, make me bulletproof", time: 71 },
  { text: "Yeah, we call this thing normal", time: 74 },
  { text: "Run away out of sight, don't know what I want", time: 77.5 },
  { text: "Wish I had a minute just to turn me off", time: 80.5 },
  { text: "Kerosene, dopamine, what I gotta do", time: 83.5 },
  { text: "Yeah, we call this thing normal", time: 86.7 },


  { text: "How I'm 'posed to feel?", time: 89.5 },
  { text: "Used to think that I was built with a heart made of steel", time: 91.5 },
  { text: "Now I understand the truth, some pain don't heal", time: 95 },
  { text: "If everything's just happy, mm, that ain't real", time: 98 },
  { text: "That ain't real", time: 100.5 },
  { text: "I breathe everything out like a thousand times", time: 102 },
  { text: "Normal and special, they are just some lines", time: 105 },
  { text: "One deep sigh, then it slips away, fades away", time: 108 },
  { text: "What I try to keep never want to stay", time: 111.5 },
  { text: "Run away, pushin' me, pullin' me", time: 115 },
  { text: "Said you wanted all of me, but what is even all of me?", time: 116.8 },

  { text: "Suddenly, part of me is hauntin' me", time: 121 },
// --------------------------------------------------
  { text: "Heard the things they callin' me", time: 123.2 },
  { text: "What the hell you want from me?", time: 124.8 },

  { text: "Got me feelin' things unusual", time: 129.2 },
  { text: "And I live them all", time: 132.5 },

  { text: "Got me and my feelings up on this wall", time: 135 },
  { text: "And my knees-ees", time: 138.5 },




  { text: "Kerosene, dopamine, chemical induced", time: 141 },
  { text: "Fantasy and fame, yeah, the things we choose", time: 143.5 },
  { text: "Show me hate, show me love, make me bulletproof", time: 147 },
  { text: "Yeah, we call this thing normal", time: 150 },
  { text: "Run away out of sight, don't know what I want", time: 153 },
  { text: "Wish I had a minute just to turn me off", time: 155.5 },
  //ygvhjkhgfghjk
  { text: "Kerosene, dopamine, what I gotta do", time: 159.5 },
  { text: "Yeah, we call this thing normal", time: 163 },

  { text: "No, we, no, we, no, we call this thing normal", time: 166.5 },
  { text: "No, we, no, we, no, we call this thing normal", time: 169.5 },
  { text: "No, we, no, we, no, we call this thing normal", time: 173.5 }
];

// Animar las letras
function updateLyrics() {
  var time = audio.currentTime; // Mantiene los decimales exactos
  
  // Encuentra la línea actual
  var currentLineIndex = lyricsData.findIndex(
    (line) => time >= line.time
  );

  // Busca la última línea cuyo tiempo ya haya pasado
  var currentLine = null;
  for (var i = lyricsData.length - 1; i >= 0; i--) {
    if (time >= lyricsData[i].time) {
      currentLine = lyricsData[i];
      break;
    }
  }

  if (currentLine) {
    var duration = time - currentLine.time;
    var fadeInDuration = 0.5; // Duración de aparición suave en segundos

    // Transición de opacidad fluida
    var opacity = Math.min(1, duration / fadeInDuration);

    // Oculta la frase suavemente si pasan más de 4 segundos sin nueva línea
    if (duration > 4) {
      opacity = Math.max(0, 1 - (duration - 4) / 0.5);
    }

    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

// Se ejecuta cada 100 ms para mayor precisión en la animación
setInterval(updateLyrics, 100);

// Función para ocultar el título
function ocultarTitulo() {
  var titulos = document.querySelectorAll(".titulo");
  titulos.forEach((titulo) => {
    titulo.style.animation = "fadeOut 3s ease-in-out forwards";
    setTimeout(function () {
      titulo.style.display = "none";
    }, 3000);
  });
}

// Oculta el título a los 10 segundos de haber iniciado la canción
setTimeout(ocultarTitulo, 10000);






let ultimoRastro = 0;

function lanzarChispas(x, y) {
  const numParticulas = 8; // Misma cantidad del diseño original
  
  for (let i = 0; i < numParticulas; i++) {
    const chispa = document.createElement('div');
    chispa.className = 'spark';
    document.body.appendChild(chispa);

    // Mismos cálculos de dispersión y rotación
    const destinationX = (Math.random() - 0.5) * 120;
    const destinationY = (Math.random() - 0.5) * 120;
    const rotacion = Math.random() * 360;

    chispa.style.left = `${x}px`;
    chispa.style.top = `${y}px`;
    chispa.style.setProperty('--dx', `${destinationX}px`);
    chispa.style.setProperty('--dy', `${destinationY}px`);
    chispa.style.setProperty('--rot', `${rotacion}deg`);

    // Limpieza exacta tras 800ms
    setTimeout(() => {
      chispa.remove();
    }, 800);
  }
}

// Clic puntual (Mouse o Touch)
document.addEventListener('pointerdown', (e) => {
  lanzarChispas(e.clientX, e.clientY);
});

// Deslizamiento de dedo/mouse
document.addEventListener('pointermove', (e) => {
  if (e.buttons > 0) {
    const ahora = Date.now();
    // Emite la ráfaga exacta cada 60ms para no saturar la pantalla
    if (ahora - ultimoRastro > 60) {
      lanzarChispas(e.clientX, e.clientY);
      ultimoRastro = ahora;
    }
  }
});
