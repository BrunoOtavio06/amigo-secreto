// Páginas HTML do Amigo Secreto. Tudo inline (CSS + JS) para funcionar em
// qualquer hospedagem estática, inclusive em subpasta do GitHub Pages.

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const primeiroNome = (nome) => nome.trim().split(/\s+/)[0];

const css = /* css */ `
  :root {
    --bg: #f7f1e6;
    --bg-2: #efe4d0;
    --card: #fffdf8;
    --ink: #2b211b;
    --muted: #7a6a5c;
    --red: #b3262d;
    --red-dark: #8c1c22;
    --green: #1f5c43;
    --gold: #d6a23a;
    --line: #e7dcc8;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; height: 100%; }
  body {
    background:
      radial-gradient(1200px 600px at 50% -10%, #fff8ea 0%, transparent 60%),
      linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%);
    background-color: var(--bg);
    color: var(--ink);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -webkit-tap-highlight-color: transparent;
    min-height: 100dvh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: max(20px, env(safe-area-inset-top)) 16px max(20px, env(safe-area-inset-bottom));
    overflow-x: hidden;
  }
  main {
    width: 100%;
    max-width: 420px;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 28px;
    padding: 32px 24px 28px;
    text-align: center;
    box-shadow: 0 1px 0 #fff inset, 0 24px 60px -30px rgba(80, 40, 10, .35);
    position: relative;
  }
  .eyebrow {
    margin: 0 0 18px;
    font-size: 12px;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: var(--green);
    font-weight: 700;
  }
  h1 {
    margin: 0 0 8px;
    font-family: ui-serif, "Iowan Old Style", Georgia, "Times New Roman", serif;
    font-size: 34px;
    line-height: 1.1;
    font-weight: 700;
  }
  .lead { margin: 0 auto 8px; max-width: 30ch; color: var(--muted); font-size: 16px; line-height: 1.5; }

  .gift {
    display: block;
    margin: 8px auto 4px;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    width: 190px;
    height: 190px;
    touch-action: manipulation;
  }
  .gift svg { width: 100%; height: 100%; overflow: visible; }
  .gift .wobble { transform-origin: 100px 150px; animation: wobble 2.8s ease-in-out infinite; }
  .gift .lid { transform-origin: 100px 82px; transition: transform .7s cubic-bezier(.2, .9, .3, 1.3), opacity .5s ease .25s; }
  .opened .gift .wobble { animation: none; }
  .opened .gift .lid { transform: translate(14px, -70px) rotate(24deg); opacity: 0; }
  .opened .gift { pointer-events: none; }
  @keyframes wobble {
    0%, 70%, 100% { transform: rotate(0); }
    76% { transform: rotate(-4deg); }
    82% { transform: rotate(4deg); }
    88% { transform: rotate(-2deg); }
    94% { transform: rotate(1deg); }
  }

  .btn {
    display: block;
    width: 100%;
    min-height: 56px;
    border: 0;
    border-radius: 16px;
    background: var(--red);
    color: #fff;
    font: inherit;
    font-size: 17px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 6px 0 var(--red-dark);
    transition: transform .08s ease, box-shadow .08s ease;
    touch-action: manipulation;
  }
  .btn:active { transform: translateY(4px); box-shadow: 0 2px 0 var(--red-dark); }
  .btn:focus-visible, .gift:focus-visible { outline: 3px solid var(--gold); outline-offset: 4px; }
  .btn.ghost {
    background: transparent;
    color: var(--muted);
    box-shadow: none;
    min-height: 44px;
    font-size: 15px;
    font-weight: 600;
    margin-top: 18px;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .btn.ghost:active { transform: none; }

  .result { display: none; animation: rise .6s cubic-bezier(.2, .9, .3, 1.2) both; }
  .revealed .result { display: block; }
  .revealed .gift { display: none; }
  .opened .before { display: none; }

  /* Retrato do amigo secreto: moldura quadrada de bengala doce + gorro */
  .retrato {
    position: relative;
    width: min(220px, 64vw);
    margin: 58px auto 22px;
    transform: rotate(-2.5deg);
    animation: pop .75s cubic-bezier(.2, .9, .3, 1.35) both;
  }
  .retrato .moldura {
    padding: 11px;
    border-radius: 8px;
    background: repeating-linear-gradient(45deg, var(--red) 0 11px, #fff 11px 22px);
    box-shadow: 0 18px 30px -16px rgba(80, 30, 10, .55), 0 0 0 1px rgba(0, 0, 0, .06);
  }
  .retrato .quadro { position: relative; }
  .retrato .foto {
    position: relative;
    aspect-ratio: 1;
    overflow: hidden;
    border: 4px solid var(--gold);
    border-radius: 3px;
    background: var(--green);
  }
  .retrato img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .retrato .inicial {
    display: flex;
    width: 100%;
    height: 100%;
    align-items: center;
    justify-content: center;
    font-family: ui-serif, "Iowan Old Style", Georgia, "Times New Roman", serif;
    font-size: 96px;
    font-weight: 700;
    color: #fff;
    background: radial-gradient(circle at 50% 40%, #2f7a5a 0%, var(--green) 70%);
  }
  .retrato .gorro {
    position: absolute;
    z-index: 2;
    pointer-events: none;
    filter: drop-shadow(0 4px 4px rgba(60, 20, 10, .3));
  }
  .retrato .azevinho {
    position: absolute;
    right: -16px;
    bottom: -14px;
    width: 64px;
    z-index: 2;
    pointer-events: none;
    filter: drop-shadow(0 3px 3px rgba(40, 20, 10, .25));
  }
  @keyframes pop {
    from { opacity: 0; transform: translateY(40px) scale(.6) rotate(8deg); }
    to { opacity: 1; transform: rotate(-2.5deg); }
  }
  .result .label { margin: 0; color: var(--muted); font-size: 16px; }
  .result .name {
    margin: 6px 0 4px;
    font-family: ui-serif, "Iowan Old Style", Georgia, "Times New Roman", serif;
    font-size: clamp(38px, 12vw, 52px);
    line-height: 1.05;
    font-weight: 700;
    color: var(--red);
    overflow-wrap: anywhere;
  }
  .result .hint { margin: 12px auto 0; max-width: 28ch; color: var(--muted); font-size: 15px; line-height: 1.5; }
  @keyframes rise { from { opacity: 0; transform: translateY(16px) scale(.96); } to { opacity: 1; transform: none; } }

  .confetti { position: fixed; inset: 0; pointer-events: none; overflow: hidden; z-index: 10; }
  .confetti i {
    position: absolute;
    top: -12px;
    width: 9px;
    height: 14px;
    border-radius: 2px;
    animation: fall linear forwards;
  }
  @keyframes fall {
    to { transform: translate3d(var(--dx), 110vh, 0) rotate(var(--rot)); }
  }
  @media (prefers-reduced-motion: reduce) {
    .gift .wobble, .confetti { animation: none !important; display: none; }
    .gift .lid, .result, .retrato { transition: none; animation: none; }
  }
  footer { margin-top: 22px; font-size: 13px; color: var(--muted); }
`;

const giftSvg = /* html */ `
<svg viewBox="0 0 200 200" aria-hidden="true">
  <ellipse cx="100" cy="184" rx="62" ry="8" fill="#000" opacity=".08"/>
  <g class="wobble">
    <rect x="36" y="88" width="128" height="92" rx="10" fill="#b3262d"/>
    <path d="M46 88 H154 A10 10 0 0 1 164 98 V104 H36 V98 A10 10 0 0 1 46 88 Z" fill="#8c1c22" opacity=".55"/>
    <rect x="90" y="88" width="20" height="92" fill="#d6a23a"/>
    <g class="lid">
      <rect x="28" y="66" width="144" height="28" rx="8" fill="#c8323a"/>
      <rect x="90" y="66" width="20" height="28" fill="#e2b04a"/>
      <path d="M100 66 C 80 30, 48 40, 60 58 C 66 66, 86 66, 100 66 Z" fill="#d6a23a"/>
      <path d="M100 66 C 120 30, 152 40, 140 58 C 134 66, 114 66, 100 66 Z" fill="#d6a23a"/>
      <path d="M100 66 C 86 48, 66 46, 68 56 C 72 62, 88 64, 100 66 Z" fill="#b8851f" opacity=".5"/>
      <path d="M100 66 C 114 48, 134 46, 132 56 C 128 62, 112 64, 100 66 Z" fill="#b8851f" opacity=".5"/>
      <circle cx="100" cy="66" r="9" fill="#e9bd5a"/>
    </g>
  </g>
</svg>`;

// Gorro de Papai Noel (a ponta cai para a direita, com o pompom).
const gorroSvg = /* html */ `
<svg viewBox="0 0 120 104" aria-hidden="true">
  <path d="M14 80 C 18 44, 40 12, 76 10 C 98 9, 112 22, 108 50 C 100 40, 90 36, 82 40 C 92 52, 100 66, 106 80 Z" fill="#c8323a"/>
  <path d="M82 40 C 90 36, 100 40, 108 50 C 110 36, 104 22, 92 16 C 98 26, 94 34, 82 40 Z" fill="#8c1c22" opacity=".45"/>
  <path d="M14 80 C 18 50, 34 24, 58 15 C 40 30, 32 54, 34 80 Z" fill="#8c1c22" opacity=".25"/>
  <rect x="4" y="70" width="112" height="26" rx="13" fill="#fffdf8"/>
  <path d="M10 88 C 30 94, 90 94, 110 88" stroke="#e4dacb" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="108" cy="54" r="13" fill="#fffdf8"/>
  <circle cx="104" cy="58" r="6" fill="#e4dacb" opacity=".7"/>
</svg>`;

const azevinhoSvg = /* html */ `
<svg viewBox="0 0 64 56" aria-hidden="true">
  <path d="M30 34 C 22 20, 8 18, 2 24 C 8 26, 8 32, 4 36 C 10 36, 12 42, 10 46 C 18 42, 26 42, 30 34 Z" fill="#1f5c43"/>
  <path d="M34 34 C 40 18, 54 14, 62 18 C 56 22, 58 28, 62 32 C 56 34, 56 40, 58 44 C 50 42, 40 44, 34 34 Z" fill="#2f7a5a"/>
  <path d="M30 34 C 22 28, 14 26, 6 26 M34 34 C 42 28, 50 24, 58 22" stroke="#0f3a28" stroke-width="1.4" fill="none" opacity=".5"/>
  <circle cx="28" cy="38" r="6" fill="#b3262d"/>
  <circle cx="38" cy="39" r="6" fill="#c8323a"/>
  <circle cx="33" cy="30" r="6" fill="#b3262d"/>
  <circle cx="26" cy="36" r="1.8" fill="#fff" opacity=".7"/>
  <circle cx="36" cy="37" r="1.8" fill="#fff" opacity=".7"/>
  <circle cx="31" cy="28" r="1.8" fill="#fff" opacity=".7"/>
</svg>`;

// Posição padrão do gorro: encaixado no canto de cima da foto.
// Valores em % do lado da foto (x/y = canto superior esquerdo do gorro).
export const GORRO_PADRAO = { x: -26, y: -38, largura: 72, giro: -20 };

const head = (titulo, descricao) => /* html */ `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#f7f1e6">
<title>${esc(titulo)}</title>
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎁</text></svg>">
<style>${css}</style>
</head>`;

// foto: { src: "data:image/jpeg;base64,..." | null, gorro: {x, y, largura, giro} | null }
export function paginaPessoa(nome, amigo, foto = {}) {
  const pn = primeiroNome(nome);
  const g = { ...GORRO_PADRAO, ...(foto.gorro || {}) };
  const estiloGorro = `left:${g.x}%;top:${g.y}%;width:${g.largura}%;transform:rotate(${g.giro}deg)`;
  // O nome sorteado fica codificado só para não aparecer de cara em pré-visualizações.
  const codificado = Buffer.from(amigo, "utf8").toString("base64");
  return `${head("Amigo Secreto · Família Carvalho", `${pn}, toque para descobrir quem você tirou 🎁`)}
<body>
<main id="app">
  <p class="eyebrow">Amigo Secreto · Família Carvalho</p>

  <div class="before">
    <h1>Olá, ${esc(pn)}!</h1>
    <p class="lead">Seu amigo secreto já foi sorteado. Confira se ninguém está espiando e abra o presente.</p>
  </div>

  <button class="gift" id="gift" type="button" aria-label="Abrir o presente e revelar meu amigo secreto">${giftSvg}</button>

  <div class="before">
    <button class="btn" id="revelar" type="button">Revelar meu amigo secreto</button>
  </div>

  <section class="result" aria-live="polite">
    <p class="label">${esc(pn)}, você tirou</p>
    <p class="name" id="nome"></p>
    <figure class="retrato">
      <div class="moldura"><div class="quadro">
        <div class="foto" id="foto"></div>
        ${foto.gorro === false ? "" : `<div class="gorro" style="${estiloGorro}">${gorroSvg}</div>`}
      </div></div>
      <div class="azevinho">${azevinhoSvg}</div>
    </figure>
    <p class="hint">Guarde segredo! 🤫<br>Você pode abrir este link de novo quando quiser.</p>
    <button class="btn ghost" id="esconder" type="button">Esconder</button>
  </section>
</main>
<script>
(function () {
  var app = document.getElementById("app");
  var alvo = document.getElementById("nome");
  var dado = ${JSON.stringify(codificado)};
  var fotoSrc = ${JSON.stringify(foto.src || "")};
  var caixaFoto = document.getElementById("foto");
  function decodificar(b64) {
    var bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function confete() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cores = ["#b3262d", "#1f5c43", "#d6a23a", "#e9bd5a", "#2f7a5a"];
    var box = document.createElement("div");
    box.className = "confetti";
    for (var i = 0; i < 90; i++) {
      var p = document.createElement("i");
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = cores[i % cores.length];
      p.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
      p.style.setProperty("--rot", (Math.random() * 900 - 450) + "deg");
      p.style.animationDuration = (2.2 + Math.random() * 1.8) + "s";
      p.style.animationDelay = (Math.random() * 0.4) + "s";
      if (Math.random() < 0.4) { p.style.width = "8px"; p.style.height = "8px"; p.style.borderRadius = "50%"; }
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 4800);
  }
  var timer;
  function mostrarFoto(nome) {
    caixaFoto.textContent = "";
    if (fotoSrc) {
      var img = new Image();
      img.alt = "Foto de " + nome;
      img.src = fotoSrc;
      caixaFoto.appendChild(img);
    } else {
      var ini = document.createElement("span");
      ini.className = "inicial";
      ini.textContent = nome.charAt(0).toUpperCase();
      caixaFoto.appendChild(ini);
    }
  }
  function revelar() {
    if (app.classList.contains("opened")) return;
    var nome = decodificar(dado);
    alvo.textContent = nome;
    mostrarFoto(nome);
    app.classList.add("opened");
    if (navigator.vibrate) navigator.vibrate([30, 40, 60]);
    var espera = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 550;
    timer = setTimeout(function () {
      app.classList.add("revealed");
      confete();
    }, espera);
  }
  function esconder() {
    clearTimeout(timer);
    app.classList.remove("opened", "revealed");
    alvo.textContent = "";
    caixaFoto.textContent = "";
  }
  document.getElementById("gift").addEventListener("click", revelar);
  document.getElementById("revelar").addEventListener("click", revelar);
  document.getElementById("esconder").addEventListener("click", esconder);
})();
</script>
</body>
</html>
`;
}

export function paginaInicial() {
  return `${head("Amigo Secreto · Família Carvalho", "Abra o seu link pessoal para descobrir quem você tirou 🎁")}
<body>
<main>
  <p class="eyebrow">Família Carvalho</p>
  <h1>Amigo Secreto</h1>
  ${giftSvg.replace("<svg", '<svg style="width:170px;height:170px;display:block;margin:8px auto"')}
  <p class="lead">O sorteio já foi feito! Para ver quem você tirou, abra o link pessoal que você recebeu — ele termina com o seu nome.</p>
  <footer>Ex.: …/bruno</footer>
</main>
</body>
</html>
`;
}

export function pagina404(slugs) {
  return `${head("Amigo Secreto · Família Carvalho", "Abra o seu link pessoal para descobrir quem você tirou 🎁")}
<body>
<main>
  <p class="eyebrow">Amigo Secreto · Família Carvalho</p>
  <h1>Hmm, não achei esse nome</h1>
  <p class="lead">Confira se o link está igualzinho ao que você recebeu. Se não der certo, fale com quem organizou o sorteio.</p>
</main>
<script>
// Corrige links digitados com maiúsculas, acentos ou espaços (ex.: /Catarina, /joão).
(function () {
  var slugs = ${JSON.stringify(slugs)};
  var partes = location.pathname.split("/").filter(Boolean);
  if (!partes.length) return;
  var ultimo;
  try { ultimo = decodeURIComponent(partes[partes.length - 1]); } catch (e) { return; }
  var s = ultimo.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (s && s !== ultimo && slugs.indexOf(s) !== -1) {
    partes[partes.length - 1] = s;
    location.replace("/" + partes.join("/") + "/");
  }
})();
</script>
</body>
</html>
`;
}

// --- Lista de presentes -------------------------------------------------------
// pessoas: [{ nome, foto: { src, gorro }, pedidos: [{ presente, link?, site? }], obs? }]

const cssPresentes = /* css */ `
  html:has(body.lista), body.lista { height: auto; }
  body.lista { display: block; padding-left: 16px; padding-right: 16px; background-attachment: fixed; }
  .lista main { max-width: 600px; margin: 0 auto; text-align: left; padding: 28px 20px 12px; }
  .lista h1 { text-align: center; }
  .lista .lead { text-align: center; margin-bottom: 22px; }
  .pessoas { list-style: none; margin: 0; padding: 0; }
  .pessoa {
    display: grid;
    grid-template-columns: 88px 1fr;
    gap: 18px;
    align-items: start;
    padding: 22px 0;
    border-top: 1px solid var(--line);
  }
  .retrato.mini { width: 80px; margin: 14px 0 0 4px; animation: none; transform: rotate(-2.5deg); }
  .retrato.mini .moldura { padding: 5px; border-radius: 5px; background: repeating-linear-gradient(45deg, var(--red) 0 5px, #fff 5px 10px); }
  .retrato.mini .foto { border-width: 2px; }
  .retrato.mini .inicial { font-size: 36px; }
  .retrato.mini .gorro { filter: drop-shadow(0 2px 2px rgba(60, 20, 10, .3)); }
  .pessoa h2 {
    margin: 2px 0 8px;
    font-family: ui-serif, "Iowan Old Style", Georgia, "Times New Roman", serif;
    font-size: 24px;
    line-height: 1.15;
    color: var(--red);
  }
  .pedidos { margin: 0; padding-left: 1.2em; }
  .pedidos.um { list-style: none; padding-left: 0; }
  .pedidos li { margin: 0 0 10px; font-size: 16px; line-height: 1.45; overflow-wrap: anywhere; }
  .pedidos li::marker { color: var(--muted); }
  .pedidos a {
    display: inline-block;
    margin-top: 2px;
    color: var(--green);
    font-size: 14px;
    font-weight: 600;
    text-underline-offset: 3px;
  }
  .obs { margin: 4px 0 0; color: var(--muted); font-size: 15px; line-height: 1.45; }
  .nada { margin: 0; color: var(--muted); font-size: 15px; font-style: italic; }
  .lista footer { text-align: center; }
`;

function dominio(url) {
  try {
    const h = new URL(url).hostname.replace(/^www\./, "");
    return h === "a.co" || h === "amzn.to" ? "amazon.com.br" : h;
  } catch { return "a loja"; }
}

function retratoMini(p) {
  const g = { ...GORRO_PADRAO, ...(p.foto.gorro || {}) };
  const estilo = `left:${g.x}%;top:${g.y}%;width:${g.largura}%;transform:rotate(${g.giro}deg)`;
  const dentro = p.foto.src
    ? `<img src="${p.foto.src}" alt="">`
    : `<span class="inicial">${esc(p.nome.charAt(0).toUpperCase())}</span>`;
  return `<figure class="retrato mini" aria-hidden="true">
      <div class="moldura"><div class="quadro">
        <div class="foto">${dentro}</div>
        ${p.foto.gorro === false ? "" : `<div class="gorro" style="${estilo}">${gorroSvg}</div>`}
      </div></div>
    </figure>`;
}

function itemPedido(ped) {
  const link = ped.link
    ? `<br><a href="${esc(ped.link)}" target="_blank" rel="noopener noreferrer">Ver em ${esc(ped.site || dominio(ped.link))}</a>`
    : "";
  return `<li>${esc(ped.presente)}${link}</li>`;
}

export function paginaPresentes(pessoas, atualizadoEm) {
  const itens = pessoas.map((p) => {
    const corpo = p.pedidos.length
      ? `<ol class="pedidos${p.pedidos.length === 1 ? " um" : ""}">${p.pedidos.map(itemPedido).join("")}</ol>` +
        (p.obs ? `<p class="obs">${esc(p.obs)}</p>` : "")
      : `<p class="nada">${esc(primeiroNome(p.nome))} ainda não pediu nenhum presente.</p>`;
    return `<li class="pessoa">
    ${retratoMini(p)}
    <div>
      <h2>${esc(p.nome)}</h2>
      ${corpo}
    </div>
  </li>`;
  }).join("\n  ");

  return `${head("Lista de presentes · Família Carvalho", "O que cada um pediu no grupo do amigo secreto 🎁")
    .replace("</style>", cssPresentes + "</style>")}
<body class="lista">
<main>
  <h1>Lista de presentes</h1>
  <p class="lead">O que cada um pediu no grupo do amigo secreto. Quando houver mais de uma opção, escolha a que preferir.</p>
  <ul class="pessoas">
  ${itens}
  </ul>
  <footer>Atualizada em ${esc(atualizadoEm)}</footer>
</main>
</body>
</html>
`;
}
