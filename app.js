(function () {
  "use strict";

  const cfg = window.INVITACION_CONFIG;
  if (!cfg) return;

  // 1. Título de la página
  document.title = cfg.tituloPagina || "Mis Quince Años";

  // 2. SECCIÓN 0: Portada
  const portadaBg = document.getElementById("portada-bg-img");
  const portadaPlayer = document.getElementById("portada-player-img");
  const portadaNombre = document.getElementById("portada-nombre");
  const portadaSubtitulo = document.getElementById("portada-subtitulo");
  const portadaYoutube = document.getElementById("portada-youtube");

  if (portadaBg) portadaBg.src = cfg.portada.imagenFondo;
  if (portadaPlayer) portadaPlayer.src = cfg.portada.imagenReproductor;

  if (portadaNombre) {
    portadaNombre.innerHTML = "";
    cfg.portada.nombreLineas.forEach((linea) => {
      const span = document.createElement("span");
      span.textContent = linea;
      portadaNombre.appendChild(span);
    });
  }

  if (portadaSubtitulo) {
    portadaSubtitulo.textContent = cfg.portada.subtitulo;
  }

  if (portadaYoutube && cfg.portada.youtubeVideoId) {
    portadaYoutube.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
      cfg.portada.youtubeVideoId
    )}`;
  }

  // 3. SECCIÓN 1: Mensaje de bienvenida
  const bienvenidaBg = document.getElementById("bienvenida-bg-img");
  const bienvenidaPapel = document.getElementById("bienvenida-papel-img");
  const bienvenidaTexto = document.getElementById("bienvenida-texto");

  if (bienvenidaBg) bienvenidaBg.src = cfg.bienvenida.imagenFondo;
  if (bienvenidaPapel) bienvenidaPapel.src = cfg.bienvenida.imagenPapel;
  if (bienvenidaTexto) {
    bienvenidaTexto.innerHTML = "";
    cfg.bienvenida.lineas.forEach((linea) => {
      const p = document.createElement("p");
      p.textContent = linea;
      bienvenidaTexto.appendChild(p);
    });
  }

  // 4. SECCIÓN 2: Padres y Padrinos
  const familiaBg = document.getElementById("familia-bg-img");
  const familiaTexto = document.getElementById("familia-texto");

  if (familiaBg) familiaBg.src = cfg.familia.imagenFondo;
  if (familiaTexto) {
    familiaTexto.innerHTML = "";

    const addLine = (parent, text) => {
      const p = document.createElement("p");
      p.textContent = text;
      parent.appendChild(p);
    };

    addLine(familiaTexto, cfg.familia.introPadres);

    const boxPadres = document.createElement("div");
    boxPadres.className = "familia-highlight-box";
    cfg.familia.padres.forEach((nombre) => addLine(boxPadres, nombre));
    familiaTexto.appendChild(boxPadres);

    addLine(familiaTexto, cfg.familia.introPadrinos);

    const boxPadrinos = document.createElement("div");
    boxPadrinos.className = "familia-highlight-box familia-highlight-box--padrinos";
    cfg.familia.padrinos.forEach((nombre) => addLine(boxPadrinos, nombre));
    familiaTexto.appendChild(boxPadrinos);

    cfg.familia.cierre.forEach((linea) => addLine(familiaTexto, linea));
  }

  // 5. SECCIÓN 3: Cuenta Regresiva
  const cdBg = document.getElementById("countdown-bg-img");
  const cdTit1 = document.getElementById("countdown-titulo-1");
  const cdTit2 = document.getElementById("countdown-titulo-2");
  const cdFecha = document.getElementById("countdown-fecha");

  if (cdBg) cdBg.src = cfg.cuentaRegresiva.imagenFondo;
  if (cdTit1) cdTit1.textContent = cfg.cuentaRegresiva.tituloLinea1;
  if (cdTit2) cdTit2.textContent = cfg.cuentaRegresiva.tituloLinea2;
  if (cdFecha) {
    cdFecha.innerHTML = `<span>${escapeHtml(
      cfg.cuentaRegresiva.etiquetaFecha
    )}</span><span>${escapeHtml(cfg.cuentaRegresiva.textoFecha)}</span>`;
  }

  // Lógica del contador regresivo en vivo
  const elDias = document.getElementById("cd-dias");
  const elHoras = document.getElementById("cd-horas");
  const elMinutos = document.getElementById("cd-minutos");
  const elSegundos = document.getElementById("cd-segundos");

  const targetTime = new Date(cfg.cuentaRegresiva.fechaObjetivoISO).getTime();

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function updateCountdown() {
    const now = Date.now();
    let diff = Math.max(0, targetTime - now);

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= dias * 1000 * 60 * 60 * 24;
    const horas = Math.floor(diff / (1000 * 60 * 60));
    diff -= horas * 1000 * 60 * 60;
    const minutos = Math.floor(diff / (1000 * 60));
    diff -= minutos * 1000 * 60;
    const segundos = Math.floor(diff / 1000);

    if (elDias) elDias.textContent = pad2(dias);
    if (elHoras) elHoras.textContent = pad2(horas);
    if (elMinutos) elMinutos.textContent = pad2(minutos);
    if (elSegundos) elSegundos.textContent = pad2(segundos);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 6. SECCIÓN 4: Itinerario
  const itBgTop = document.getElementById("itinerario-bg-top-img");
  const itBgBottom = document.getElementById("itinerario-bg-bottom-img");
  const itTitulo = document.getElementById("itinerario-titulo");
  const itLista = document.getElementById("itinerario-lista");

  if (itBgTop) itBgTop.src = cfg.itinerario.imagenFondo;
  if (itBgBottom) itBgBottom.src = cfg.itinerario.imagenFondo;
  if (itTitulo) itTitulo.textContent = cfg.itinerario.titulo;

  if (itLista) {
    itLista.innerHTML = "";
    cfg.itinerario.eventos.forEach((ev) => {
      const horaEl = document.createElement("div");
      horaEl.className = "itinerario-hora";
      horaEl.style.top = `calc(${ev.topHora} * var(--u))`;
      horaEl.textContent = ev.hora;
      itLista.appendChild(horaEl);

      ev.descripciones.forEach((desc) => {
        const descEl = document.createElement("div");
        descEl.className = "itinerario-desc";
        descEl.style.top = `calc(${desc.top} * var(--u))`;
        descEl.textContent = desc.texto;
        itLista.appendChild(descEl);
      });
    });
  }

  // 7. SECCIÓN 5: Ubicación
  const ubLink = document.getElementById("ubicacion-link");
  const ubBg = document.getElementById("ubicacion-bg-img");
  const ubHand = document.getElementById("ubicacion-hand-img");

  if (ubLink) ubLink.href = cfg.ubicacion.enlaceMapa;
  if (ubBg) {
    ubBg.src = cfg.ubicacion.imagenFondo;
    ubBg.alt = cfg.ubicacion.alt;
  }
  if (ubHand) ubHand.src = cfg.ubicacion.imagenIconoClic;

  // 8. SECCIÓN 6: Dress Code
  const dcBg = document.getElementById("dresscode-bg-img");
  if (dcBg) {
    dcBg.src = cfg.dressCode.imagenFondo;
    dcBg.alt = cfg.dressCode.alt;
  }

  // 9. SECCIÓN 7: Confirmar Asistencia (Formulario -> WhatsApp)
  const confBg = document.getElementById("confirmar-bg-img");
  const confPlaque = document.getElementById("confirmar-plaque-area");
  const confForm = document.getElementById("confirmar-form");
  const inputNombre = document.getElementById("rsvp-nombre");
  const inputDni = document.getElementById("rsvp-dni");
  const rsvpFeedback = document.getElementById("rsvp-feedback");

  if (confBg) {
    confBg.src = cfg.confirmacion.imagenFondo;
    confBg.alt = cfg.confirmacion.alt;
  }

  if (confPlaque && inputNombre) {
    confPlaque.addEventListener("click", () => {
      inputNombre.focus();
    });
  }

  if (inputDni) {
    inputDni.addEventListener("input", () => {
      inputDni.value = inputDni.value.replace(/\D/g, "").slice(0, 8);
    });
  }

  if (confForm && inputNombre && inputDni) {
    confForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = inputNombre.value.trim();
      const dni = inputDni.value.trim();

      if (rsvpFeedback) {
        rsvpFeedback.classList.remove("is-success");
        rsvpFeedback.textContent = "";
      }

      if (nombre.length < 2) {
        if (rsvpFeedback) {
          rsvpFeedback.textContent = "Por favor, ingresa tu nombre y apellidos.";
        }
        inputNombre.focus();
        return;
      }

      if (!/^\d{8}$/.test(dni)) {
        if (rsvpFeedback) {
          rsvpFeedback.textContent = "Por favor, ingresa un DNI válido de 8 dígitos.";
        }
        inputDni.focus();
        return;
      }

      const numero = String(cfg.confirmacion.numeroWhatsApp || "51962935852").replace(/\D/g, "");
      const plantilla =
        cfg.confirmacion.mensajePlantilla ||
        "¡Hola! Confirmo mi asistencia a los XV Años de Hellen Lucero ✨\n\nNombre: {nombre}\nDNI: {dni}";
      const mensaje = plantilla
        .replace("{nombre}", nombre)
        .replace("{dni}", dni);

      const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

      if (rsvpFeedback) {
        rsvpFeedback.classList.add("is-success");
        rsvpFeedback.textContent = "¡Listo! Abriendo WhatsApp para enviar tu confirmación...";
      }

      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // 10. SECCIÓN 8: Regalo + Despedida
  const regLink = document.getElementById("regalo-link");
  const regBg = document.getElementById("regalo-bg-img");
  const regHand = document.getElementById("regalo-hand-img");
  const regPapel = document.getElementById("regalo-papel-img");
  const regTexto = document.getElementById("regalo-texto");
  const despTit = document.getElementById("despedida-titulo");
  const despSub = document.getElementById("despedida-subtitulo");

  if (regLink) regLink.href = cfg.regalo.enlaceRegalo;
  if (regBg) regBg.src = cfg.regalo.imagenFondo;
  if (regHand) regHand.src = cfg.regalo.imagenIconoClic;
  if (regPapel) regPapel.src = cfg.regalo.imagenPapel;
  if (regTexto) regTexto.textContent = cfg.regalo.textoBoton;
  if (despTit) despTit.textContent = cfg.regalo.despedidaTitulo;
  if (despSub) despSub.textContent = cfg.regalo.despedidaSubtitulo;

  // 11. SECCIÓN 9: Galería
  const galeriaSec = document.getElementById("sec-galeria");
  if (galeriaSec) {
    galeriaSec.innerHTML = "";
    cfg.galeria.forEach((foto) => {
      const box = document.createElement("div");
      box.className = "crop-box galeria-item";
      box.style.top = `calc(${foto.box.top} * var(--u))`;
      box.style.height = `calc(${foto.box.height} * var(--u))`;

      const img = document.createElement("img");
      img.src = foto.imagen;
      img.alt = foto.alt || "";
      img.style.left = `calc(${foto.crop.left} * var(--u))`;
      img.style.top = `calc(${foto.crop.top} * var(--u))`;
      img.style.width = `calc(${foto.crop.width} * var(--u))`;
      img.style.height = `calc(${foto.crop.height} * var(--u))`;

      box.appendChild(img);
      galeriaSec.appendChild(box);
    });
  }

  // 12. SECCIÓN 10: Colaboradores simbólicos (Producción & Música)
  const colabTitulo = document.getElementById("colab-titulo");
  const colabGrid = document.getElementById("colab-grid");

  if (cfg.colaboradores) {
    if (colabTitulo && cfg.colaboradores.titulo) {
      colabTitulo.textContent = cfg.colaboradores.titulo;
    }
    if (colabGrid && Array.isArray(cfg.colaboradores.empresas)) {
      colabGrid.innerHTML = "";
      cfg.colaboradores.empresas.forEach((emp, idx) => {
        if (idx > 0) {
          const sep = document.createElement("div");
          sep.className = "colab-sep";
          sep.setAttribute("aria-hidden", "true");
          colabGrid.appendChild(sep);
        }

        const item = document.createElement("div");
        item.className = "colab-item";

        const wrap = document.createElement("div");
        wrap.className = "colab-logo-wrap";

        const img = document.createElement("img");
        img.src = emp.logo;
        img.alt = emp.nombre;
        img.className = `colab-logo ${emp.clase || ""}`.trim();

        const label = document.createElement("span");
        label.className = "colab-nombre";
        label.textContent = emp.nombre;

        wrap.appendChild(img);
        item.appendChild(wrap);
        item.appendChild(label);
        colabGrid.appendChild(item);
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
