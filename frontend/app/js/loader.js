document.addEventListener("DOMContentLoaded", () => {
  const loader = document.createElement("div");
  loader.id = "page-loader";

  loader.innerHTML = `
    <div class="loader-bg"></div>
    <div class="loader-overlay"></div>

    <div class="loader-content">

      <div class="loader-top">
        <span>COLLA DE GEGANTERS I GRALLERS</span>
      </div>

      <div class="loader-logo">
        <div class="loader-circle">
          <img src="/images/logo1.png" alt="Logo Colla de Gegants" class="loader-img-logo" />
        </div>
      </div>

      <div class="loader-title">
        <span>QUAN EL POBLE</span>
        <strong>ES FA <em>GEGANT</em></strong>
      </div>

      <div class="loader-town-sketch">
        <svg viewBox="0 0 500 70" fill="none" stroke="currentColor" stroke-width="1.2">
          <path d="M50 45 Q 150 15, 250 40 T 450 45" opacity="0.5"/>
          <path d="M30 65 L30 50 L35 48 L35 65 M50 65 L50 58 L53 57 L53 65 M70 65 L70 55 L75 52 L80 55 L80 65 M95 65 L95 42 L100 38 L105 42 L105 65 M120 65 L120 52 L125 50 L130 52 L130 65 M150 65 L150 35 L160 30 L170 35 L170 65 M190 65 L190 48 L200 45 L210 48 L210 65 M230 65 L230 40 L245 35 L260 40 L260 65 M280 65 L280 50 L285 48 L290 50 L290 65 M310 65 L310 52 L315 50 L320 52 L320 65 M340 65 L340 55 L350 53 L360 55 L360 65 M380 65 L380 58 L410 58 L410 65 M430 65 L430 60 L460 60 L460 65" />
          <line x1="10" y1="65" x2="490" y2="65" />
        </svg>
      </div>

      <div class="loader-subtitle-town">
        <span>SANT VICENÇ DE MONTALT</span>
      </div>

      <div class="loader-line">
        <div class="loader-progress"></div>
      </div>

      <div class="loader-bottom">
        <span>PREPARANT LA FESTA</span>
        <span class="loader-percent">0%</span>
      </div>

    </div>
  `;

  document.body.prepend(loader);

  /* =========================
     CSS DEL LOADER RESPONSIVE
  ========================= */

  const style = document.createElement("style");

  style.textContent = `
    #page-loader {
      position: fixed;
      inset: 0;
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      background: #8d1018;
      color: #fff;
      opacity: 1;
      visibility: visible;
      transition: opacity 1s ease, visibility 1s ease;
    }

    #page-loader.hide {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    /* IMAGEN DE FONS */
    .loader-bg {
      position: absolute;
      inset: -30px;
      background-image: url("/images/hero.png");
      background-size: cover;
      background-position: center;
      filter: grayscale(15%) contrast(1.05) brightness(0.58);
      transform: scale(1.05);
      animation: loaderZoom 8s ease-out forwards;
    }

    .loader-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        135deg,
        rgba(80, 0, 5, .88),
        rgba(130, 12, 20, .65) 45%,
        rgba(20, 0, 0, .72)
      );
    }

    .loader-overlay::after {
      content: "";
      position: absolute;
      inset: 0;
      background: radial-gradient(
        circle at center,
        transparent 0%,
        rgba(0,0,0,.25) 55%,
        rgba(0,0,0,.65) 100%
      );
    }

    /* CONTENIDO */
    .loader-content {
      position: relative;
      z-index: 2;
      width: min(900px, 90vw);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 20px 0;
    }

    /* TOP */
    .loader-top {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 24px;
      color: rgba(255,255,255,.9);
      font-size: clamp(.6rem, 1.2vw, .75rem);
      font-weight: 800;
      letter-spacing: .28em;
      text-transform: uppercase;
      animation: loaderFadeUp .8s ease both;
    }

    .loader-top::before,
    .loader-top::after {
      content: "";
      width: 34px;
      height: 1px;
      background: #d51f2a;
    }

    /* LOGO CIRCULAR */
    .loader-logo {
      margin-bottom: 20px;
      animation: loaderLogo .9s cubic-bezier(.2,.8,.2,1) both;
    }

    .loader-circle {
      position: relative;
      width: 110px;
      height: 110px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.95);
      border: 2px solid rgba(255,255,255,.9);
      border-radius: 50%;
      box-shadow: 0 0 0 7px rgba(255,255,255,.08), 0 20px 50px rgba(0,0,0,.35);
      overflow: hidden;
    }

    .loader-circle::before {
      content: "";
      position: absolute;
      inset: 6px;
      border: 1px solid rgba(141, 16, 24, .3);
      border-radius: 50%;
      pointer-events: none;
      z-index: 2;
    }

    .loader-img-logo {
      width: 80%;
      height: 80%;
      object-fit: contain;
    }

    /* TITULO */
    .loader-title {
      display: flex;
      flex-direction: column;
      margin-bottom: 18px;
      animation: loaderFadeUp 1s .15s ease both;
    }

    .loader-title span {
      font-size: clamp(.8rem, 1.5vw, 1.15rem);
      font-weight: 700;
      letter-spacing: .25em;
      margin-bottom: 4px;
      opacity: .85;
    }

    .loader-title strong {
      font-family: Georgia, "Times New Roman", serif;
      font-size: clamp(2.5rem, 6.5vw, 5.8rem);
      line-height: .95;
      letter-spacing: -.03em;
      font-weight: 700;
    }

    .loader-title em {
      color: #df2631;
      font-weight: 500;
      font-style: italic;
    }

    /* ILUSTRACIÓN PUEBLO */
    .loader-town-sketch {
      width: min(320px, 60vw);
      color: rgba(255, 255, 255, 0.75);
      margin-bottom: 6px;
      animation: loaderFadeUp .8s .2s ease both;
    }

    .loader-subtitle-town {
      font-size: clamp(.55rem, 1vw, .7rem);
      letter-spacing: .3em;
      font-weight: 800;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 28px;
      text-transform: uppercase;
      animation: loaderFadeUp .8s .25s ease both;
    }

    /* PROGRESO */
    .loader-line {
      position: relative;
      width: min(430px, 75vw);
      height: 2px;
      overflow: hidden;
      background: rgba(255,255,255,.25);
      margin-bottom: 10px;
      animation: loaderFadeUp .8s .3s ease both;
    }

    .loader-progress {
      width: 0%;
      height: 100%;
      background: #fff;
      box-shadow: 0 0 15px rgba(255,255,255,.8);
      transition: width .15s linear;
    }

    /* BOTTOM */
    .loader-bottom {
      width: min(430px, 75vw);
      display: flex;
      justify-content: space-between;
      color: rgba(255,255,255,.65);
      font-size: .62rem;
      font-weight: 700;
      letter-spacing: .18em;
      animation: loaderFadeUp .8s .4s ease both;
    }

    .loader-percent {
      color: #fff;
    }

    /* ANIMACIONES */
    @keyframes loaderZoom {
      from { transform: scale(1.05); }
      to { transform: scale(1.12); }
    }

    @keyframes loaderFadeUp {
      from { opacity: 0; transform: translateY(15px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes loaderLogo {
      from { opacity: 0; transform: scale(.75) rotate(-12deg); }
      to { opacity: 1; transform: scale(1) rotate(0); }
    }

    /* ADAPTACIÓN MÓVIL OPTIMIZADA */
    @media (max-width: 600px) {
      .loader-content {
        width: 92vw;
        padding: 10px;
      }
      .loader-top {
        font-size: .52rem;
        letter-spacing: .15em;
        margin-bottom: 16px;
      }
      .loader-top::before,
      .loader-top::after {
        width: 15px;
      }
      .loader-circle {
        width: 85px;
        height: 85px;
      }
      .loader-title {
        margin-bottom: 14px;
      }
      .loader-title strong {
        font-size: clamp(2.2rem, 11vw, 3.8rem);
      }
      .loader-town-sketch {
        width: 240px;
      }
      .loader-subtitle-town {
        margin-bottom: 20px;
      }
    }
  `;

  document.head.appendChild(style);

  /* =========================
     LÓGICA DE PROGRESO
  ========================= */

  const progress = loader.querySelector(".loader-progress");
  const percent = loader.querySelector(".loader-percent");

  let value = 0;
  const duration = 1800;
  const start = performance.now();

  function updateLoader(time) {
    const elapsed = time - start;
    value = Math.min(100, Math.round((elapsed / duration) * 100));

    progress.style.width = `${value}%`;
    percent.textContent = `${value}%`;

    if (value < 100) {
      requestAnimationFrame(updateLoader);
    } else {
      setTimeout(() => {
        loader.classList.add("hide");
        document.body.classList.add("page-loaded");

        setTimeout(() => {
          loader.remove();
        }, 1000);
      }, 350);
    }
  }

  requestAnimationFrame(updateLoader);
});