/* Decoración de fiestas — Diego Barber Studio.
   Se activa sola del 1 de diciembre al 6 de enero (hora de Santiago) y desaparece sola después.
   Para revisarla fuera de fecha: ?navidad=1  ·  para ocultarla: ?navidad=0
   Todo es decorativo: no recibe clics (pointer-events:none) y queda detrás del texto del hero. */
(function () {
  "use strict";
  var q = (location.search.match(/[?&]navidad=([01])/) || [])[1];
  var hoy = new Date().toLocaleDateString("en-CA", { timeZone: "America/Santiago" }).split("-");
  var mes = +hoy[1], dia = +hoy[2];
  var temporada = (mes === 12) || (mes === 1 && dia <= 6);
  if (q === "0" || (!temporada && q !== "1")) return;
  document.documentElement.classList.add("dn-fiestas");

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var movil = function () { return innerWidth < 821; };

  /* ---------- estilos ---------- */
  var css = [
    ".dn-capa{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:3}",
    ".hero .dn-capa{z-index:1}",
    "main>section.dn-sec{position:relative}",
    ".dn-defs{position:absolute;width:0;height:0;overflow:hidden}",
    ".dn-x{position:absolute;opacity:0;transform:translateY(-14px);transition:opacity 1.4s ease calc(var(--i,0)*.14s),transform 1.6s cubic-bezier(.2,.8,.2,1) calc(var(--i,0)*.14s)}",
    ".dn-on .dn-x{opacity:1;transform:none}",
    /* esferas colgantes */
    ".dn-colg{top:0;width:var(--t,30px);margin-left:calc(var(--t,30px)/-2);transform-origin:50% 0}",
    ".dn-on .dn-colg{animation:dn-mecer var(--dur,7s) ease-in-out calc(var(--i,0)*-.9s) infinite}",
    ".dn-hilo{display:block;width:1px;height:var(--hilo,40px);margin:0 auto;background:linear-gradient(#8A6A22,#D4AF5A 70%,#F3DE9C)}",
    ".dn-colg svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 6px 10px rgba(0,0,0,.55))}",
    "@keyframes dn-mecer{0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}}",
    /* guirnalda */
    ".dn-guir{left:0;right:0;top:0;height:60px}",
    ".dn-guir svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}",
    ".dn-luz{position:absolute;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:#FFF4D6;box-shadow:0 0 6px 2px rgba(255,226,160,.75),0 0 16px 4px rgba(212,175,90,.35)}",
    ".dn-on .dn-luz{animation:dn-luz 4.8s ease-in-out infinite;animation-delay:var(--dl,0s)}",
    "@keyframes dn-luz{0%,100%{opacity:1}50%{opacity:.35}}",
    ".dn-cuenta{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px}",
    /* destellos y copos */
    ".dn-dest{width:var(--t,14px);height:var(--t,14px)}",
    ".dn-on .dn-dest svg{animation:dn-dest var(--dur,5s) ease-in-out infinite;animation-delay:var(--dl,0s)}",
    "@keyframes dn-dest{0%,100%{opacity:.25;transform:scale(.6) rotate(0)}50%{opacity:1;transform:scale(1) rotate(45deg)}}",
    ".dn-dest svg,.dn-copo svg,.dn-regalo svg,.dn-arbol svg{display:block;width:100%;height:auto;overflow:visible}",
    ".dn-copo{width:var(--t,26px);opacity:.0}",
    ".dn-on .dn-copo{opacity:.55}",
    ".dn-on .dn-copo svg{animation:dn-girar 40s linear infinite}",
    "@keyframes dn-girar{to{transform:rotate(360deg)}}",
    ".dn-regalo{width:var(--t,70px);filter:drop-shadow(0 10px 14px rgba(0,0,0,.6))}",
    ".dn-arbol{width:var(--t,120px)}",
    ".dn-on .dn-arbol .dn-foco{animation:dn-luz 3.6s ease-in-out infinite}",
    /* polvo dorado del hero */
    ".dn-polvo{position:absolute;top:-12px;width:var(--t,2px);height:var(--t,2px);border-radius:50%;background:#F3DE9C;box-shadow:0 0 6px 1px rgba(243,222,156,.6);opacity:0;animation:dn-caer var(--dur,16s) linear infinite;animation-delay:var(--dl,0s)}",
    "@keyframes dn-caer{0%{opacity:0;transform:translate3d(0,0,0)}8%{opacity:var(--o,.8)}85%{opacity:var(--o,.8)}100%{opacity:0;transform:translate3d(var(--dx,20px),var(--alto,700px),0)}}",
    /* saludo */
    ".dn-saludo{right:clamp(24px,5vw,80px);bottom:clamp(40px,47%,520px);text-align:center;color:#D4AF5A;padding:22px 34px;background:radial-gradient(closest-side,rgba(8,7,6,.72),rgba(8,7,6,.4) 60%,transparent)}",
    ".dn-saludo b{display:block;font-family:var(--script,'Pinyon Script',cursive);font-weight:400;font-size:clamp(2.2rem,3.6vw,3.4rem);line-height:1;background:linear-gradient(180deg,#F3DE9C 0%,#D4AF5A 45%,#8A6A22 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 8px rgba(0,0,0,.7))}",
    ".dn-saludo small{display:block;margin-top:.5rem;font-size:.62rem;letter-spacing:.42em;text-transform:uppercase;color:#D4AF5A;opacity:.85}",
    ".dn-saludo small::before,.dn-saludo small::after{content:'';display:inline-block;width:22px;height:1px;background:#D4AF5A;vertical-align:middle;margin:0 .7em;opacity:.7}",
    /* qué se ve en cada tamaño */
    "@media (max-width:820px){.dn-pc{display:none}}",
    "@media (min-width:821px){.dn-mov{display:none}}",
    "@media (max-width:1379px){.dn-margen{display:none}}",
    "@media (prefers-reduced-motion:reduce){.dn-x{transition:none}.dn-on .dn-colg,.dn-on .dn-luz,.dn-on .dn-dest svg,.dn-on .dn-copo svg,.dn-on .dn-arbol .dn-foco,.dn-polvo{animation:none}.dn-polvo{opacity:.5;transform:translateY(calc(var(--alto,700px)*var(--p,.5)))}}"
  ].join("\n");
  var st = document.createElement("style"); st.id = "dn-estilos"; st.textContent = css;
  document.head.appendChild(st);

  /* ---------- piezas (SVG) ---------- */
  var DEFS = '<svg class="dn-defs" aria-hidden="true" focusable="false"><defs>' +
    '<radialGradient id="dn-esf" cx=".34" cy=".3" r=".75"><stop offset="0" stop-color="#FFF6D8"/><stop offset=".16" stop-color="#F3DE9C"/><stop offset=".5" stop-color="#D4AF5A"/><stop offset=".86" stop-color="#7A5C1C"/><stop offset="1" stop-color="#4A3810"/></radialGradient>' +
    '<radialGradient id="dn-neg" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#4A4236"/><stop offset=".35" stop-color="#1C1813"/><stop offset="1" stop-color="#050403"/></radialGradient>' +
    '<linearGradient id="dn-lin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8A6A22"/><stop offset=".42" stop-color="#F3DE9C"/><stop offset=".58" stop-color="#D4AF5A"/><stop offset="1" stop-color="#8A6A22"/></linearGradient>' +
    '<linearGradient id="dn-cinta" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8A6A22"/><stop offset=".5" stop-color="#F3DE9C"/><stop offset="1" stop-color="#B8913E"/></linearGradient>' +
    '</defs></svg>';
  var tapa = '<rect x="16" y="0" width="8" height="5" rx="1" fill="url(#dn-lin)"/><path d="M18 0a2 2 0 0 1 4 0" fill="none" stroke="#D4AF5A" stroke-width=".8"/>';
  var SVG = {
    /* esfera dorada con banda grabada */
    esfera: '<svg viewBox="0 0 40 44" aria-hidden="true">' + tapa +
      '<circle cx="20" cy="24" r="16" fill="url(#dn-esf)"/>' +
      '<ellipse cx="20" cy="24" rx="16" ry="4.2" fill="none" stroke="#FFF3CC" stroke-opacity=".55" stroke-width=".6"/>' +
      '<ellipse cx="20" cy="24" rx="16" ry="6.4" fill="none" stroke="#5C4512" stroke-opacity=".5" stroke-width=".5"/>' +
      '<ellipse cx="14" cy="17" rx="4" ry="2.4" fill="#fff" fill-opacity=".45" transform="rotate(-35 14 17)"/></svg>',
    /* esfera negra con filete dorado */
    negra: '<svg viewBox="0 0 40 44" aria-hidden="true">' + tapa +
      '<circle cx="20" cy="24" r="16" fill="url(#dn-neg)" stroke="#D4AF5A" stroke-width=".7"/>' +
      '<path d="M4.6 22.5c5 2.6 25.8 2.6 30.8 0M4.6 26c5 2.6 25.8 2.6 30.8 0" fill="none" stroke="url(#dn-cinta)" stroke-width="1.1"/>' +
      '<path d="M20 31.5l1.2 2.6 2.6 1.2-2.6 1.2-1.2 2.6-1.2-2.6-2.6-1.2 2.6-1.2z" fill="#F3DE9C" opacity=".9"/>' +
      '<ellipse cx="14" cy="16.5" rx="3.6" ry="2" fill="#fff" fill-opacity=".22" transform="rotate(-35 14 16.5)"/></svg>',
    /* gota alargada (remate) */
    gota: '<svg viewBox="0 0 40 74" aria-hidden="true">' + tapa +
      '<path d="M20 5c9 8 13 17 13 25 0 9-6 15-13 15S7 39 7 30C7 22 11 13 20 5z" fill="url(#dn-esf)"/>' +
      '<path d="M20 45l3 9-3 18-3-18z" fill="url(#dn-lin)"/>' +
      '<path d="M8.2 28h23.6" stroke="#FFF3CC" stroke-opacity=".5" stroke-width=".6"/>' +
      '<ellipse cx="15" cy="20" rx="2.6" ry="5" fill="#fff" fill-opacity=".4" transform="rotate(20 15 20)"/></svg>',
    /* estrella dorada colgante */
    estrella: '<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M20 0v6" stroke="#D4AF5A" stroke-width=".8"/>' +
      '<path d="M20 6l4.1 9.2 10 1-7.5 6.7 2.2 9.8L20 27.6l-8.8 5.1 2.2-9.8-7.5-6.7 10-1z" fill="url(#dn-lin)" stroke="#F3DE9C" stroke-width=".5" stroke-linejoin="round"/>' +
      '<path d="M20 6l0 21.6M6 16.2l14 11.4M34 16.2L20 27.6" stroke="#8A6A22" stroke-opacity=".45" stroke-width=".5"/></svg>',
    destello: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0c.6 5.6 3.4 8.6 10 10-6.6 1.4-9.4 4.4-10 10-.6-5.6-3.4-8.6-10-10C6.6 8.6 9.4 5.6 10 0z" fill="#F3DE9C"/></svg>',
    copo: '<svg viewBox="-20 -20 40 40" aria-hidden="true"><g stroke="#D4AF5A" stroke-width=".9" stroke-linecap="round" fill="none">' +
      [0, 60, 120].map(function (a) { return '<g transform="rotate(' + a + ')"><path d="M0-18V18M0-12l-4-4M0-12l4-4M0 12l-4 4M0 12l4 4M0-6l-3-2.5M0-6l3-2.5M0 6l-3 2.5M0 6l3 2.5"/></g>'; }).join("") +
      '</g><circle r="1.6" fill="#F3DE9C"/></svg>',
    regalo: '<svg viewBox="0 0 80 78" aria-hidden="true">' +
      '<rect x="6" y="30" width="68" height="46" rx="2" fill="#0F0D0A" stroke="#8A6A22" stroke-width=".8"/>' +
      '<rect x="3" y="22" width="74" height="12" rx="2" fill="#16130F" stroke="#8A6A22" stroke-width=".8"/>' +
      '<rect x="35" y="22" width="10" height="54" fill="url(#dn-cinta)"/>' +
      '<path d="M40 22c-6-12-20-14-20-6 0 5 10 7 20 6zM40 22c6-12 20-14 20-6 0 5-10 7-20 6z" fill="none" stroke="url(#dn-lin)" stroke-width="3"/>' +
      '<path d="M40 22l-7 12M40 22l7 12" stroke="#D4AF5A" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="40" cy="22" r="3.2" fill="#F3DE9C"/></svg>',
    regaloChico: '<svg viewBox="0 0 80 78" aria-hidden="true">' +
      '<rect x="10" y="32" width="60" height="44" rx="2" fill="url(#dn-lin)"/>' +
      '<rect x="7" y="25" width="66" height="11" rx="2" fill="#D4AF5A"/>' +
      '<rect x="36" y="25" width="8" height="51" fill="#0F0D0A"/><rect x="7" y="48" width="66" height="7" fill="#0F0D0A"/>' +
      '<path d="M40 25c-5-10-16-11-16-5 0 4 8 6 16 5zM40 25c5-10 16-11 16-5 0 4-8 6-16 5z" fill="none" stroke="#0F0D0A" stroke-width="2.6"/></svg>',
    arbol: function () {
      var luces = [[50, 44], [41, 70], [60, 82], [34, 104], [55, 118], [70, 132], [28, 146], [46, 158], [66, 170], [22, 190], [40, 200], [60, 208], [78, 196]];
      return '<svg viewBox="0 0 100 240" aria-hidden="true">' +
        '<path d="M50 22L30 70h10L22 120h12L12 180h14L4 226h92l-22-46h14l-22-60h12L60 70h10z" fill="none" stroke="url(#dn-lin)" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<path d="M50 34L34 226M50 34l16 192" stroke="#8A6A22" stroke-opacity=".35" stroke-width=".6"/>' +
        '<path d="M44 226h12v12H44z" fill="none" stroke="#D4AF5A" stroke-width="1"/>' +
        '<path d="M50 4l3.6 8 8.8.9-6.6 5.9 1.9 8.6L50 23l-7.7 4.4 1.9-8.6-6.6-5.9 8.8-.9z" fill="url(#dn-lin)"/>' +
        luces.map(function (p, i) { return '<circle class="dn-foco" cx="' + p[0] + '" cy="' + p[1] + '" r="1.8" fill="#FFF4D6" style="animation-delay:' + (-i * .45) + 's;filter:drop-shadow(0 0 3px #F3DE9C)"/>'; }).join("") +
        '</svg>';
    }
  };

  function nodo(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstChild; }
  function pieza(clase, html, estilo, i) {
    var el = document.createElement("span");
    el.className = "dn-x " + clase; el.setAttribute("aria-hidden", "true");
    el.innerHTML = html; el.style.cssText = estilo || ""; el.style.setProperty("--i", i || 0);
    return el;
  }
  function colgante(tipo, left, hilo, tam, i, extra) {
    return pieza("dn-colg " + (extra || ""), '<i class="dn-hilo"></i>' + SVG[tipo], "left:" + left + ";--hilo:" + hilo + ";--t:" + tam + "px;--dur:" + (6 + (i % 3) * 1.3) + "s", i);
  }

  /* guirnalda en ondas: cordón dorado doble con luces cálidas; se redibuja según el ancho */
  function guirnalda(cont, prof) {
    var w = cont.clientWidth || innerWidth, ondas = Math.max(2, Math.round(w / (movil() ? 150 : 260)));
    var paso = w / ondas, d = "", d2 = "", luces = "", cuentas = "";
    for (var k = 0; k < ondas; k++) {
      var x0 = k * paso, x1 = x0 + paso, cx = (x0 + x1) / 2;
      d += (k ? "" : "M" + x0 + " 2") + " Q" + cx + " " + (prof * 2) + " " + x1 + " 2";
      d2 += (k ? "" : "M" + x0 + " 5") + " Q" + cx + " " + (prof * 2 + 4) + " " + x1 + " 5";
      for (var j = 1; j <= 4; j++) {
        var t = j / 5, x = x0 + paso * t, y = 2 + 2 * t * (1 - t) * (prof * 2 - 2);
        luces += '<span class="dn-luz" style="left:' + x.toFixed(1) + "px;top:" + (y + 3).toFixed(1) + "px;--dl:" + (-((k * 4 + j) * 0.73) % 4.8).toFixed(2) + 's"></span>';
      }
      if (k) cuentas += '<span class="dn-cuenta" style="left:' + x0.toFixed(1) + 'px;top:4px">' + SVG.destello + "</span>";
    }
    cont.innerHTML = '<svg viewBox="0 0 ' + w + ' 60" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="' + d + '" fill="none" stroke="url(#dn-cinta)" stroke-width="1.3"/>' +
      '<path d="' + d2 + '" fill="none" stroke="#8A6A22" stroke-opacity=".7" stroke-width=".7"/></svg>' + luces + cuentas;
  }

  var guirnaldas = [];
  function montarGuirnalda(capa, prof, i, clase) {
    var g = pieza("dn-guir " + (clase || ""), "", "", i);
    capa.appendChild(g); guirnaldas.push([g, prof]); guirnalda(g, prof);
  }

  var observar = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("dn-on"); observar.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  function mostrar(capa) { if (observar && !reduce) observar.observe(capa); else capa.classList.add("dn-on"); }

  /* ---------- hero ---------- */
  function decorarHero(hero) {
    var capa = document.createElement("div"); capa.className = "dn-capa"; capa.setAttribute("aria-hidden", "true");
    var media = hero.querySelector(".hero-media");
    if (media && media.nextSibling) hero.insertBefore(capa, media.nextSibling); else hero.appendChild(capa);
    montarGuirnalda(capa, 18, 0);
    /* escritorio: esferas sobre la foto (columna derecha, sin texto) */
    [["esfera", "60%", "70px", 40], ["gota", "67%", "150px", 34], ["negra", "74%", "40px", 46], ["estrella", "80%", "120px", 34], ["esfera", "86%", "210px", 30], ["negra", "93%", "96px", 38]]
      .forEach(function (a, i) { capa.appendChild(colgante(a[0], a[1], a[2], a[3], i + 1, "dn-pc")); });
    /* móvil: pocas y pequeñas, arriba a la derecha */
    [["negra", "72%", "14px", 24], ["estrella", "83%", "40px", 20], ["esfera", "93%", "8px", 26]]
      .forEach(function (a, i) { capa.appendChild(colgante(a[0], a[1], a[2], a[3], i + 1, "dn-mov")); });
    var saludo = pieza("dn-saludo dn-pc", "<b>Felices Fiestas</b><small>Diego Barber Studio</small>", "", 7);
    capa.appendChild(saludo);
    /* polvo dorado que cae despacio */
    var n = movil() ? 18 : 34;
    for (var k = 0; k < n; k++) {
      var p = document.createElement("i"); p.className = "dn-polvo";
      p.style.cssText = "left:" + (Math.random() * 100).toFixed(1) + "%;--t:" + (1.2 + Math.random() * 2.4).toFixed(1) + "px;--dur:" + (13 + Math.random() * 12).toFixed(1) + "s;--dl:" + (-Math.random() * 25).toFixed(1) + "s;--dx:" + (Math.random() * 60 - 30).toFixed(0) + "px;--o:" + (.35 + Math.random() * .55).toFixed(2) + ";--p:" + Math.random().toFixed(2);
      capa.appendChild(p);
    }
    var alto = function () { capa.style.setProperty("--alto", (hero.offsetHeight + 24) + "px"); };
    alto(); addEventListener("resize", alto);
    requestAnimationFrame(function () { capa.classList.add("dn-on"); });
  }

  /* ---------- secciones ---------- */
  function decorarSecciones() {
    var secs = [].slice.call(document.querySelectorAll("main > section")).filter(function (s) { return !s.classList.contains("map-sec"); });
    secs.forEach(function (s, i) {
      s.classList.add("dn-sec");
      var capa = document.createElement("div"); capa.className = "dn-capa"; capa.setAttribute("aria-hidden", "true");
      s.insertBefore(capa, s.firstChild);
      var pad = parseFloat(getComputedStyle(s).paddingTop) || 64, libre = pad - 12; /* todo colgante cabe en el margen superior */
      var der = i % 2 === 0, lado = function (pct) { return der ? (100 - pct) + "%" : pct + "%"; };
      var c = 0;
      if (i % 3 === 0) montarGuirnalda(capa, movil() ? 10 : 14, c++);
      /* racimo de 3 colgantes en una esquina superior (en móvil siempre a la derecha: a la izquierda va el título) */
      var tipos = [["esfera", "negra", "gota"], ["negra", "estrella", "esfera"], ["estrella", "esfera", "negra"]][i % 3];
      var tam = [30, 26, 22], posPc = [6, 11, 16];
      tipos.forEach(function (t, k) {
        var alto = t === "gota" ? tam[k] * 1.85 : tam[k] * 1.1;
        var hilo = Math.max(6, Math.min(libre - alto, [libre * .45, libre * .2, libre * .65][k] + (k * 7)));
        capa.appendChild(colgante(t, lado(posPc[k]), hilo.toFixed(0) + "px", tam[k], c++, "dn-pc"));
      });
      var tm = [20, 16, 18], hm = [Math.max(4, libre - 34), 8, Math.max(4, libre - 46)];
      ["negra", "estrella", "esfera"].forEach(function (t, k) {
        capa.appendChild(colgante(t, (100 - [5, 12, 19][k]) + "%", hm[k].toFixed(0) + "px", tm[k], c++, "dn-mov"));
      });
      /* destellos que titilan en el margen superior */
      [[der ? 30 : 70, .35], [der ? 46 : 54, .7]].forEach(function (d, k) {
        capa.appendChild(pieza("dn-dest dn-pc", SVG.destello, "left:" + d[0] + "%;top:" + (pad * d[1] - 7).toFixed(0) + "px;--t:" + (k ? 10 : 14) + "px;--dur:" + (4 + k * 1.7) + "s;--dl:" + (-k * 1.3) + "s", c++));
      });
      /* márgenes laterales en pantallas anchas (centrado en el espacio libre junto al contenido) */
      var margen = function (ladoDer, ancho, mover) { return (ladoDer ? "right:" : "left:") + "calc(25% - 277px - " + (ancho / 2) + "px + " + (mover || 0) + "px)"; };
      if (i === 1 || i === 5) capa.appendChild(pieza("dn-arbol dn-margen", SVG.arbol(), margen(!der, 100) + ";top:" + (pad + 30) + "px;--t:100px", c++));
      if (i === 2 || i === 6) {
        capa.appendChild(pieza("dn-regalo dn-margen", SVG.regalo, margen(!der, 78, -8) + ";bottom:" + (pad - 10) + "px;--t:78px", c++));
        capa.appendChild(pieza("dn-regalo dn-margen", SVG.regaloChico, margen(!der, 46, 30) + ";bottom:" + (pad - 14) + "px;--t:46px", c++));
      }
      [[-20, .3, 30], [24, .62, 20]].forEach(function (m, k) {
        capa.appendChild(pieza("dn-copo dn-margen", SVG.copo, margen(der, m[2], m[0]) + ";top:" + (m[1] * 100) + "%;--t:" + m[2] + "px", c++));
      });
      /* en móvil: un regalo pequeño en el margen inferior izquierdo de algunas secciones */
      if (i === 1 || i === 4) { /* solo donde el margen inferior está libre */
        var pb = parseFloat(getComputedStyle(s).paddingBottom) || 64;
        capa.appendChild(pieza("dn-regalo dn-mov", i === 1 ? SVG.regalo : SVG.regaloChico, "left:14px;bottom:" + Math.max(6, (pb - 44) / 2).toFixed(0) + "px;--t:40px", c++));
      }
      mostrar(capa);
    });
  }

  function iniciar() {
    document.body.insertBefore(nodo(DEFS), document.body.firstChild);
    var hero = document.querySelector("header.hero"); if (hero) decorarHero(hero);
    decorarSecciones();
    var t; addEventListener("resize", function () { clearTimeout(t); t = setTimeout(function () { guirnaldas.forEach(function (g) { guirnalda(g[0], g[1]); }); }, 200); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
