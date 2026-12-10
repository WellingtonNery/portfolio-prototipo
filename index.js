(() => {
"use strict";

/* =========================================================
   A. UTILITÁRIOS
   ========================================================= */
const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = n => String(n).padStart(2, "0");
// localStorage pode falhar (modo privado, iframe): sempre dentro de try/catch
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
};

/* =========================================================
   B. TEXTOS (PT / EN)
   Tudo que aparece na tela mora aqui. Pra mudar um texto,
   muda só neste objeto.
   ========================================================= */
const T = {
  pt: {
    boot: ["WN-DECK v1.0 · Curitiba/BR", "", "> verificando cabeçote ........... <b>ok</b>",
           "> carregando alma.js .............. <b>ok</b>", "> raiz: poesia",
           "> ramos: código, jogos, música", "> fita detectada: LADO A · 90 MIN", "", "pronto. aperta play."],
    boot_play: "▶ PLAY", boot_skip: "pular",
    nav1: "intro", nav2: "alma", nav3: "fita", nav4: "lado B", nav5: "contato",
    hero_tag: "Estudante de Engenharia de Software",
    hero_line: "construo estruturas que resistem, no código e fora dele",
    hero_sub: "Vim da poesia, cresci querendo fazer jogos e hoje estudo como sistemas se sustentam. Meu norte é <em>arquitetura de software</em> (e, um dia, liderar tecnologia como CIO), mas o que eu levo pra qualquer projeto é outra coisa: um jeito nada convencional de olhar pro problema.",
    cta1: "▶ dar play na fita", cta2: "abrir transmissão",
    hero_loc: "Curitiba, Brasil · disponível para remoto",
    d1k: "STATUS", d1v: "fita inserida", d2k: "LADO", d2v: "A · 90 MIN", d3k: "FAIXA", d4k: "MODO", d4v: "nada convencional",
    alma_title: "alma.js",
    alma_lead: "Três canais, uma pessoa só. Troca de canal pra ouvir cada parte.",
    code: '<span class="k">const</span> alma = {\n  <span class="key">raiz</span><span class="p">:</span> <span class="s">"poesia"</span><span class="p">,</span>\n  <span class="key">ramos</span><span class="p">: [</span><span class="s">"código"</span><span class="p">,</span> <span class="s">"jogos"</span><span class="p">,</span> <span class="s">"música"</span><span class="p">],</span>\n  <span class="key">norte</span><span class="p">:</span> <span class="s">"arquitetura de software"</span><span class="p">,</span>\n  <span class="key">convencional</span><span class="p">:</span> <span class="b">false</span><span class="p">,</span>\n  <span class="key">cresce</span><span class="p">:</span> <span class="b">true</span>\n};\n\n<span class="c">// troca o canal ali do lado →</span>',
    ch1: "CH1 · engenheiro", ch2: "CH2 · escritor", ch3: "CH3 · jogador",
    v: [
      "Gosto de entender por que sistemas quebram. Quero chegar em arquitetura de software, e mais pra frente em CIO: desenhar estruturas que aguentam o tempo, a escala e as pessoas que vão mexer nelas depois de mim.",
      "Antes do código veio a escrita. Leio pra ver como outras pessoas organizam o caos, e escrevo pra organizar o meu. Um bom sistema e uma boa história têm o mesmo segredo: cada parte existe por um motivo.",
      "Cresci querendo fazer jogos, e ainda faço. Gosto dos estranhos, dos que quebram a regra do gênero. É isso que levo pra qualquer projeto: se sempre foi feito assim, vale perguntar por quê."
    ],
    f1: "período concluído · PUCPR", f2: "anos codando", f3: "fluente nos dois", f4: "Curitiba → remoto",
    route_title: "rebobinando a fita",
    r1w: "Positivo", r1t: "Análise e Desenvolvimento de Sistemas", r1d: "Primeiro contato com programação, em C. Aprendi pouco e quis mais profundidade, então troquei.",
    r2w: "PUCPR", r2t: "Engenharia de Software", r2d: "Python, JavaScript, PHP, SQL, UML, BPMN e ESP32. Aqui a programação ganhou profundidade.",
    r3w: "agora", r3t: "Modelagem de Sistemas", r3d: "Padrões de projeto, a matéria que mais conversa com arquitetura. Indo pro 3º período.",
    r4w: "próximo", r4t: "Arquiteto de software → CIO", r4d: "Projetar sistemas que duram e, um dia, liderar tecnologia.",
    fita_title: "a fita", fita_lead: "Cada projeto é uma faixa. Escolhe uma e dá play.",
    np: "tocando agora", np_paused: "pausado", np_role: "meu papel", np_stack: "stack",
    l_repo: "repositório", l_site: "site", l_figma: "protótipo no Figma",
    rec_status: "● gravando · em desenvolvimento",
    bonus_title: "faixas bônus", rack_title: "equipamento",
    ladob_title: "lado B", ladob_lead: "O que tocou antes do código. Puxa um livro ou uma fita da estante.",
    note_empty: "← puxa alguma coisa da estante",
    k_book: "livro", k_tape: "fita", k_cart: "cartucho",
    contato_title: "transmissão",
    contato_lead: "Digita help no terminal. Ou pega o atalho aí do lado, sem cerimônia.",
    footer: "feito à mão em Curitiba · fim do lado A", rewind: "⏮ rebobinar",
    t_hello: "WN-DECK terminal\ndigite <b>help</b> pra ver os comandos",
    t_help: "comandos:\n  sobre      quem é o Wellington\n  projetos   lista as faixas da fita\n  estante    livros e músicas\n  contato    como falar comigo\n  play       dá play na fita\n  eject      ejeta a fita\n  ondas      mexe nas ondas do fundo\n  lang en    switch to English\n  limpar     limpa a tela\n\n...e alguns segredos. tenta o nome de quem eu escuto.",
    t_about: "Wellington Nery. Engenharia de Software na PUCPR, indo pro 3º período.\nVeio da poesia, quer chegar em arquitetura de software (e um dia CIO)\ne não sabe fazer nada do jeito convencional.",
    t_unknown: "comando não encontrado: ", t_proj_hint: "\nclica numa faixa na seção 03 pra ver os detalhes.",
    t_pitty: "🔊 volume no máximo. segura.", t_gal: "☀ modo tropicália por alguns segundos.",
    t_waves_on: "as ondas subiram.", t_waves_off: "as ondas acalmaram.",
    t_eject: "fita ejetada... e de volta. ninguém viu.", t_play: "▶ tocando. desce até a fita.",
    t_sudo: "permissão negada. nem eu tenho root em mim mesmo.", t_konami: "↑↑↓↓←→←→BA · modo glitch."
  },
  en: {
    boot: ["WN-DECK v1.0 · Curitiba/BR", "", "> checking tape head .............. <b>ok</b>",
           "> loading soul.js ................. <b>ok</b>", "> root: poetry",
           "> branches: code, games, music", "> tape detected: SIDE A · 90 MIN", "", "ready. press play."],
    boot_play: "▶ PLAY", boot_skip: "skip",
    nav1: "intro", nav2: "soul", nav3: "tape", nav4: "side B", nav5: "contact",
    hero_tag: "Software Engineering Student",
    hero_line: "I build structures that hold, in code and beyond",
    hero_sub: "I came from poetry, grew up wanting to make games, and now I study how systems hold together. My north is <em>software architecture</em> (and, one day, leading technology as a CIO), but what I bring to any project is something else: an unconventional way of looking at the problem.",
    cta1: "▶ play the tape", cta2: "open transmission",
    hero_loc: "Curitiba, Brazil · open to remote work",
    d1k: "STATUS", d1v: "tape loaded", d2k: "SIDE", d2v: "A · 90 MIN", d3k: "TRACK", d4k: "MODE", d4v: "anything but conventional",
    alma_title: "soul.js",
    alma_lead: "Three channels, one person. Switch channels to hear each part.",
    code: '<span class="k">const</span> soul = {\n  <span class="key">root</span><span class="p">:</span> <span class="s">"poetry"</span><span class="p">,</span>\n  <span class="key">branches</span><span class="p">: [</span><span class="s">"code"</span><span class="p">,</span> <span class="s">"games"</span><span class="p">,</span> <span class="s">"music"</span><span class="p">],</span>\n  <span class="key">north</span><span class="p">:</span> <span class="s">"software architecture"</span><span class="p">,</span>\n  <span class="key">conventional</span><span class="p">:</span> <span class="b">false</span><span class="p">,</span>\n  <span class="key">growing</span><span class="p">:</span> <span class="b">true</span>\n};\n\n<span class="c">// switch channels on the side →</span>',
    ch1: "CH1 · engineer", ch2: "CH2 · writer", ch3: "CH3 · player",
    v: [
      "I like understanding why systems break. I want to get to software architecture, and later on to CIO: designing structures that survive time, scale and the people who will touch them after me.",
      "Writing came before code. I read to see how other people organize chaos, and I write to organize mine. A good system and a good story share the same secret: every part is there for a reason.",
      "I grew up wanting to make games, and I still do. I like the strange ones, the ones that break the genre's rules. That's what I bring to every project: if it's always been done this way, it's worth asking why."
    ],
    f1: "semester done · PUCPR", f2: "years coding", f3: "fluent in both", f4: "Curitiba → remote",
    route_title: "rewinding the tape",
    r1w: "Positivo", r1t: "Systems Analysis and Development", r1d: "First contact with programming, in C. I learned little and wanted more depth, so I switched.",
    r2w: "PUCPR", r2t: "Software Engineering", r2d: "Python, JavaScript, PHP, SQL, UML, BPMN and ESP32. This is where programming got deep.",
    r3w: "now", r3t: "Systems Modeling", r3d: "Design patterns, the course that talks the most to architecture. Heading into the 3rd semester.",
    r4w: "next", r4t: "Software architect → CIO", r4d: "Designing systems that last and, one day, leading technology.",
    fita_title: "the tape", fita_lead: "Every project is a track. Pick one and press play.",
    np: "now playing", np_paused: "paused", np_role: "my part", np_stack: "stack",
    l_repo: "repository", l_site: "website", l_figma: "Figma prototype",
    rec_status: "● recording · in development",
    bonus_title: "bonus tracks", rack_title: "gear",
    ladob_title: "side B", ladob_lead: "What was playing before the code. Pull a book or a tape off the shelf.",
    note_empty: "← pull something off the shelf",
    k_book: "book", k_tape: "tape", k_cart: "cartridge",
    contato_title: "transmission",
    contato_lead: "Type help in the terminal. Or take the shortcut on the side, no ceremony.",
    footer: "handmade in Curitiba · end of side A", rewind: "⏮ rewind",
    t_hello: "WN-DECK terminal\ntype <b>help</b> to see the commands",
    t_help: "commands:\n  about      who Wellington is\n  projects   list the tracks on the tape\n  shelf      books and music\n  contact    how to reach me\n  play       play the tape\n  eject      eject the tape\n  waves      stir the background waves\n  lang pt    mudar pra português\n  clear      clear the screen\n\n...and a few secrets. try the name of who I listen to.",
    t_about: "Wellington Nery. Software Engineering at PUCPR, heading into the 3rd semester.\nCame from poetry, heading to software architecture (and one day CIO),\nand can't do anything the conventional way.",
    t_unknown: "command not found: ", t_proj_hint: "\nclick a track in section 03 for details.",
    t_pitty: "🔊 volume all the way up. hold on.", t_gal: "☀ tropicália mode for a few seconds.",
    t_waves_on: "the waves rose.", t_waves_off: "the waves calmed down.",
    t_eject: "tape ejected... and back. nobody saw.", t_play: "▶ playing. scroll down to the tape.",
    t_sudo: "permission denied. not even I have root on myself.", t_konami: "↑↑↓↓←→←→BA · glitch mode."
  }
};

/* Projetos = faixas da fita */
const TRACKS = [
  { title: "Pausa", dur: "04:12", rec: true, tech: ["Flutter", "Dart", "Figma"],
    links: { repo: "https://github.com/WellingtonNery/pausa",
             figma: "https://www.figma.com/design/YUY5chQyRgP1jBIWEjVuNC/PAUSA?node-id=6-391&t=jn5TC6CPf6oaFKmh-1" },
    pt: { kind: "app mobile · pessoal",
          desc: "Um app pra registrar como você está se sentindo no momento e o que está influenciando isso (trabalho, estudos, sono, amigos, amor), criando um histórico pra autorreflexão.",
          role: "Projeto só meu, do protótipo de UI/UX no Figma até o código. Aprendi Dart do zero pra fazer." },
    en: { kind: "mobile app · personal",
          desc: "An app to log how you're feeling in the moment and what's influencing it (work, studies, sleep, friends, love), building a history for self-reflection.",
          role: "My own project, from the UI/UX prototype in Figma to the code. I learned Dart from scratch to build it." } },
  { title: "Bola na Rede", dur: "03:47", tech: ["ESP32", "C++", "IR", "HC-SR04", "DFPlayer Mini"],
    links: { repo: "https://github.com/JvVicente/BolaNaRede" },
    pt: { kind: "sistema ciberfísico · equipe",
          desc: "O gol que ninguém discute. Uma mini trave de PVC com barreiras infravermelhas e uma ESP32 que diferencia a bola de uma pessoa pelo tempo que o feixe fica cortado, comemora com som e atualiza um placar ao vivo no celular. Nos testes finais, contou 20 de 21 chutes.",
          role: "Cabeamento e montagem dos sensores e as rodadas de teste que calibraram a detecção." },
    en: { kind: "cyber-physical system · team",
          desc: "The goal nobody argues about. A small PVC goal with infrared beams and an ESP32 that tells the ball apart from a person by how long the beam stays cut, celebrates with a sound and updates a live scoreboard on your phone. In the final tests it counted 20 of 21 kicks.",
          role: "Sensor wiring and assembly, and the test rounds that calibrated the detection." } },
  { title: "100 Days of Shogun", dur: "03:20", tech: ["Python", "Pygame"],
    links: { repo: "https://github.com/WellingtonNery/100daysShogun" },
    pt: { kind: "jogo 2D · equipe",
          desc: "Jogo de decisões inspirado em Reigns. Você é um xogum e cada escolha mexe em três variáveis interligadas: Satisfação, População e Dinheiro, ao longo de 100 dias.",
          role: "Estrutura lógica do jogo, sistema de áudio, imagens e sistema de prestígio, além da documentação técnica." },
    en: { kind: "2D game · team",
          desc: "A decision-based game inspired by Reigns. You're a shogun and every choice shifts three linked variables: Satisfaction, Population and Money, over 100 days.",
          role: "The game's logic structure, audio system, images and prestige system, plus the technical documentation." } },
  { title: "PUC-Imprest", dur: "03:05", rec: true, tech: ["HTML", "JavaScript", "Tailwind CSS", "Bootstrap", "PHP", "MySQL"],
    links: { repo: "https://github.com/WellingtonNery/Owners" },
    pt: { kind: "sistema web · equipe",
          desc: "Sistema pra unificar o empréstimo de equipamentos da PUCPR, como notebooks e placas ESP32. Na segunda etapa ganhou backend em PHP e banco MySQL, com cadastros de usuários, salas, equipamentos, ocorrências e permissões.",
          role: "O CRUD de Usuários (alunos, professores e técnicos num fluxo só, com senha criptografada) e o caso de uso \"Registrar devolução\"." },
    en: { kind: "web system · team",
          desc: "A system to unify equipment loans at PUCPR, like notebooks and ESP32 boards. In its second stage it got a PHP back-end and a MySQL database, managing users, rooms, equipment, incidents and permissions.",
          role: "The Users CRUD (students, professors and staff in a single flow, with hashed passwords) and the \"Register return\" use case." } },
  { title: "Regina Olbre Prohmam", dur: "02:48", tech: ["HTML", "CSS", "JavaScript"],
    links: { repo: "https://github.com/diegobochnia/Regina-Olbre-Prohmam",
             site: "https://diegobochnia.github.io/Regina-Olbre-Prohmam/" },
    pt: { kind: "site · equipe",
          desc: "Site profissional real para a terapeuta Regina Olbre Prohmam, feito em equipe na disciplina Experiência Criativa.",
          role: "Página inicial, Sobre e Contato: estrutura, layout e implementação responsiva." },
    en: { kind: "website · team",
          desc: "A real professional website for therapist Regina Olbre Prohmam, built as a team for the Creative Experience course.",
          role: "Homepage, About and Contact: structure, layout and responsive implementation." } }
];

const BONUS = [
  { pt: "Pizzaria da Nonna", en: "Pizzaria da Nonna", tech: "HTML · CSS · JS",
    repo: "https://github.com/WellingtonNery/Pizzaria-da-Nonna", site: "https://wellingtonnery.github.io/Pizzaria-da-Nonna/" },
  { pt: "Parques de Curitiba", en: "Curitiba Parks", tech: "HTML · CSS",
    repo: "https://github.com/diegobochnia/ParquesDeCuritiba-BES-PUCPR-2026", site: "https://diegobochnia.github.io/ParquesDeCuritiba-BES-PUCPR-2026/" }
];

const RACK = ["C", "C++", "Python", "JavaScript", "PHP", "Dart", "SQL", "MySQL", "HTML", "CSS", "Tailwind", "Bootstrap", "Flutter", "ESP32", "Git", "GitHub", "UML", "BPMN", "Astah", "Figma"];

/* Estante: livros (spine), fitas (tape) e cartucho (cart).
   ATENÇÃO: os textos "p" são rascunhos. Reescreve com as suas palavras. */
const SHELF = [
  { id: "ondas", type: "book", by: "Virginia Woolf", bg: "#7A1B27", fg: "#EDE9E3", h: 290,
    pt: { t: "As Ondas", p: "Seis vozes que, juntas, formam uma vida. Daqui veio a ideia dos canais lá em cima: ninguém é uma voz só." },
    en: { t: "The Waves", p: "Six voices that together make one life. That's where the channels up there came from: nobody is a single voice." } },
  { id: "meianoite", type: "book", by: "Matt Haig", bg: "#1C1A24", fg: "#C97D84", h: 320,
    pt: { t: "A Biblioteca da Meia-Noite", p: "Uma estante com todas as vidas que você poderia ter vivido. Penso nisso sempre que escolho um caminho em vez de outro." },
    en: { t: "The Midnight Library", p: "A shelf holding every life you could have lived. I think about it every time I pick one path over another." } },
  { id: "morisaki", type: "book", by: "Satoshi Yagisawa", bg: "#C97D84", fg: "#0A0908", h: 250,
    pt: { t: "Livraria Morisaki", p: "Uma livraria pequena e quieta onde alguém se reencontra. Lembrete de que o simples, bem feito, também marca." },
    en: { t: "Morisaki Bookshop", p: "A small, quiet bookshop where someone finds themselves again. A reminder that simple, done well, also leaves a mark." } },
  { id: "pitty", type: "tape", by: "rock",
    pt: { t: "Pitty", p: "Rock com atitude e zero vontade de agradar. Trilha de quando preciso destravar. (Dica: digita pitty no terminal.)" },
    en: { t: "Pitty", p: "Rock with attitude and zero interest in pleasing anyone. My soundtrack for getting unstuck. (Tip: type pitty in the terminal.)" } },
  { id: "gal", type: "tape", by: "MPB",
    pt: { t: "Gal Costa", p: "Uma voz que nunca pediu licença pra reinventar a MPB. Ousadia com elegância." },
    en: { t: "Gal Costa", p: "A voice that never asked permission to reinvent Brazilian popular music. Boldness with elegance." } },
  { id: "jogos", type: "cart", by: "Reigns & cia.",
    pt: { t: "Jogos que quebram regras", p: "Todo jogo que pega uma regra óbvia e vira do avesso. Reigns foi a inspiração direta do 100 Days of Shogun." },
    en: { t: "Rule-breaking games", p: "Every game that takes an obvious rule and turns it inside out. Reigns directly inspired 100 Days of Shogun." } }
];

/* =========================================================
   C. IDIOMA
   ========================================================= */
let lang = store.get("wn-lang") || ((navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");
const t = key => T[lang][key] ?? key;

function applyLang(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  renderChannel(false); renderTracklist(); renderNow(); renderBonus(); renderShelf(); renderNote();
}
$$(".lang button").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.lang; store.set("wn-lang", lang); applyLang();
}));

/* =========================================================
   D. BOOT
   ========================================================= */
const boot = $("#boot"), bootText = $("#boot-text"), bootPlay = $("#boot-play");
let bootSeen = false;
try { bootSeen = sessionStorage.getItem("wn-boot") === "1"; } catch(e){}

function closeBoot(){
  boot.classList.add("off");
  try { sessionStorage.setItem("wn-boot", "1"); } catch(e){}
  document.removeEventListener("keydown", bootKeys);
  setTimeout(() => boot.remove(), 500);
}
function bootKeys(e){ if (e.key === "Enter" || e.key === " " || e.key === "Escape"){ e.preventDefault(); closeBoot(); } }

if (bootSeen){ boot.remove(); }
else {
  document.addEventListener("keydown", bootKeys);
  bootPlay.addEventListener("click", closeBoot);
  $("#boot-skip").addEventListener("click", closeBoot);
  const lines = T[lang].boot;
  let i = 0;
  const step = () => {
    bootText.innerHTML = lines.slice(0, i + 1).join("\n") + '<span class="caret">_</span>';
    i++;
    if (i < lines.length) setTimeout(step, reduceMotion ? 0 : 240);
    else { bootPlay.disabled = false; bootPlay.focus(); }
  };
  step();
}

/* =========================================================
   E. TIMECODE "REC" (conta desde que a página abriu)
   ========================================================= */
const tc = $("#timecode"), t0 = performance.now();
function updateTimecode(now){
  const s = (now - t0) / 1000;
  tc.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(Math.floor(s) % 60)}:${pad(Math.floor(s * 30) % 30)}`;
}

/* =========================================================
   F. CANAIS (alma.js)
   ========================================================= */
let channel = 0;
function renderChannel(animate = true){
  const body = $("#ch-body");
  body.textContent = T[lang].v[channel];
  $$(".ch-tabs button").forEach(b => b.setAttribute("aria-selected", Number(b.dataset.ch) === channel));
  if (animate){ body.classList.remove("tune"); void body.offsetWidth; body.classList.add("tune"); }
}
$$(".ch-tabs button").forEach(b => b.addEventListener("click", () => { channel = Number(b.dataset.ch); renderChannel(); }));

/* =========================================================
   G. PLAYER DA FITA
   ========================================================= */
const player = { i: 0, playing: false, progress: 0 };
const REAL_SECONDS = 22;               // quanto tempo real dura uma "faixa"
const toSec = d => { const [m, s] = d.split(":").map(Number); return m * 60 + s; };
const fmt = s => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;

function renderTracklist(){
  $("#tracklist").innerHTML = TRACKS.map((tr, i) => `
    <li><button type="button" data-i="${i}" aria-current="${i === player.i}">
      <span class="n">${pad(i + 1)}</span>
      <span>${tr.title}<small>${tr[lang].kind}</small></span>
      <span class="d">${tr.dur}</span>
    </button></li>`).join("");
}
function renderNow(){
  const tr = TRACKS[player.i], d = tr[lang];
  const links = [
    tr.links.repo  && `<a href="${tr.links.repo}">${t("l_repo")} ↗</a>`,
    tr.links.site  && `<a href="${tr.links.site}">${t("l_site")} ↗</a>`,
    tr.links.figma && `<a href="${tr.links.figma}">${t("l_figma")} ↗</a>`
  ].filter(Boolean).join("");
  $("#now").innerHTML = `
    <span class="lbl" id="np-lbl">${player.playing ? t("np") : t("np_paused")} · ${pad(player.i + 1)}/${pad(TRACKS.length)}</span>
    <h3>${tr.title}</h3>
    <span class="kind">${d.kind}</span>${tr.rec ? `<span class="status">${t("rec_status")}</span>` : ""}
    <div class="progress"><span id="bar"></span></div>
    <div class="time"><span id="elapsed">00:00</span><span>${tr.dur}</span></div>
    <p>${d.desc}</p>
    <h4>${t("np_role")}</h4><p>${d.role}</p>
    <h4>${t("np_stack")}</h4>
    <div class="chips">${tr.tech.map(x => `<span class="chip">${x}</span>`).join("")}</div>
    <div class="links">${links}</div>`;
  $("#cassette-label").textContent = tr.title;
  $("#deck-track").textContent = `${pad(player.i + 1)} · ${tr.title}`;
  drawProgress();
}
function setPlaying(on){
  player.playing = on;
  if (on && player.progress >= 1) player.progress = 0;
  $("#cassette-wrap").classList.toggle("playing", on);
  $("#toggle").textContent = on ? "❚❚" : "▶";
  const lbl = $("#np-lbl");
  if (lbl) lbl.textContent = `${on ? t("np") : t("np_paused")} · ${pad(player.i + 1)}/${pad(TRACKS.length)}`;
}
function select(i){
  player.i = (i + TRACKS.length) % TRACKS.length;
  player.progress = 0;
  renderTracklist(); renderNow(); setPlaying(true);
}
function drawProgress(){
  const bar = $("#bar"); if (!bar) return;
  bar.style.width = (player.progress * 100) + "%";
  $("#elapsed").textContent = fmt(player.progress * toSec(TRACKS[player.i].dur));
  // a fita "passa" de um carretel pro outro
  $("#pack-l").setAttribute("r", 28 - player.progress * 10);
  $("#pack-r").setAttribute("r", 18 + player.progress * 10);
}
$("#tracklist").addEventListener("click", e => { const b = e.target.closest("button"); if (b) select(Number(b.dataset.i)); });
$("#toggle").addEventListener("click", () => setPlaying(!player.playing));
$("#prev").addEventListener("click", () => select(player.i - 1));
$("#next").addEventListener("click", () => select(player.i + 1));

function eject(){
  const c = $("#cassette");
  c.classList.add("eject");
  setTimeout(() => c.classList.remove("eject"), 1300);
}

function renderBonus(){
  $("#bonus").innerHTML = BONUS.map(b => `
    <li><b>${b[lang]}</b><span>${b.tech}<a href="${b.repo}">${t("l_repo")}</a><a href="${b.site}">${t("l_site")}</a></span></li>`).join("");
}
$("#rack").innerHTML = RACK.map(x => `<span>${x}</span>`).join("");

/* =========================================================
   H. ESTANTE (lado B)
   ========================================================= */
let picked = null;
function renderShelf(){
  const books = SHELF.filter(s => s.type === "book").map(s => `
    <button class="spine" data-id="${s.id}" aria-pressed="${picked === s.id}"
      style="background:${s.bg};color:${s.fg};height:${s.h}px">${s[lang].t}<small>${s.by}</small></button>`).join("");
  const others = SHELF.filter(s => s.type !== "book").map(s => `
    <button class="tape ${s.type === "cart" ? "cart" : ""}" data-id="${s.id}" aria-pressed="${picked === s.id}">
      ${s.type === "tape" ? "<i></i>" : ""}<span>${s[lang].t}<small>${s.by}</small></span></button>`).join("");
  $("#shelf").innerHTML = books + `<div class="stack">${others}</div>`;
}
function renderNote(){
  const s = SHELF.find(x => x.id === picked);
  if (!s){ $("#note").innerHTML = `<p class="empty">${t("note_empty")}</p>`; return; }
  const kind = { book: "k_book", tape: "k_tape", cart: "k_cart" }[s.type];
  $("#note").innerHTML = `<span class="lbl">${t(kind)}</span><h3>${s[lang].t}</h3><p class="by">${s.by}</p><p>${s[lang].p}</p>`;
}
$("#shelf").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  picked = b.dataset.id; renderShelf(); renderNote();
});

/* =========================================================
   I. MODOS SECRETOS
   ========================================================= */
const modeTimers = {};
function mode(name, ms){
  document.body.classList.add(name);
  clearTimeout(modeTimers[name]);
  modeTimers[name] = setTimeout(() => document.body.classList.remove(name), ms);
}

/* =========================================================
   J. TERMINAL
   ========================================================= */
const out = $("#term-out"), input = $("#term-in");
const history = []; let hIdx = 0;
function print(html, cls = ""){
  const div = document.createElement("div");
  if (cls) div.className = cls;
  div.innerHTML = html;
  out.appendChild(div);
  out.scrollTop = out.scrollHeight;
}
function echo(text){ const div = document.createElement("div"); div.className = "in"; div.textContent = text; out.appendChild(div); }

const contactHTML = () =>
  `e-mail    <a href="mailto:welli.nery12@gmail.com">welli.nery12@gmail.com</a>\nlinkedin  <a href="https://www.linkedin.com/in/wellington-nery-costa/">/in/wellington-nery-costa</a>\ngithub    <a href="https://github.com/WellingtonNery">/WellingtonNery</a>`;

const COMMANDS = {
  help:     () => t("t_help"),
  sobre:    () => t("t_about"),
  projetos: () => TRACKS.map((tr, i) => `${pad(i + 1)}  ${tr.title.padEnd(22)} ${tr[lang].kind}`).join("\n") + t("t_proj_hint"),
  estante:  () => SHELF.map(s => `[${t({ book: "k_book", tape: "k_tape", cart: "k_cart" }[s.type])}] ${s[lang].t} · ${s.by}`).join("\n"),
  contato:  contactHTML,
  email:    () => `<a href="mailto:welli.nery12@gmail.com">welli.nery12@gmail.com</a>`,
  github:   () => `<a href="https://github.com/WellingtonNery">github.com/WellingtonNery</a>`,
  linkedin: () => `<a href="https://www.linkedin.com/in/wellington-nery-costa/">linkedin.com/in/wellington-nery-costa</a>`,
  play:     () => { setPlaying(true); setTimeout(() => $("#fita").scrollIntoView({ behavior: "smooth" }), 400); return t("t_play"); },
  eject:    () => { eject(); return t("t_eject"); },
  ondas:    () => { waveAmp = waveAmp > 1 ? 1 : 3.2; return waveAmp > 1 ? t("t_waves_on") : t("t_waves_off"); },
  pitty:    () => { mode("rock", 3500); return t("t_pitty"); },
  gal:      () => { mode("tropicalia", 8000); return t("t_gal"); },
  sudo:     () => t("t_sudo"),
  lang:     arg => { if (arg === "pt" || arg === "en"){ lang = arg; store.set("wn-lang", lang); applyLang(); return "ok."; } return "lang pt | lang en"; }
};
// apelidos em inglês e variações
Object.assign(COMMANDS, { ajuda: COMMANDS.help, about: COMMANDS.sobre, projects: COMMANDS.projetos,
  shelf: COMMANDS.estante, contact: COMMANDS.contato, waves: COMMANDS.ondas, "gal costa": COMMANDS.gal });

function run(raw){
  const line = raw.trim(); if (!line) return;
  echo(line); history.push(line); hIdx = history.length;
  const lower = line.toLowerCase();
  if (lower === "clear" || lower === "limpar"){ out.innerHTML = ""; return; }
  const [cmd, ...rest] = lower.split(/\s+/);
  const fn = COMMANDS[lower] || COMMANDS[cmd];
  if (fn) print(fn(rest.join(" ")), "ok");
  else { const s = document.createElement("span"); s.textContent = line; print(t("t_unknown") + s.innerHTML, "err"); }
}
$("#term-form").addEventListener("submit", e => { e.preventDefault(); run(input.value); input.value = ""; });
input.addEventListener("keydown", e => {
  if (e.key === "ArrowUp" && hIdx > 0){ hIdx--; input.value = history[hIdx]; e.preventDefault(); }
  if (e.key === "ArrowDown"){ hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ""; e.preventDefault(); }
});

/* Código Konami: ↑ ↑ ↓ ↓ ← → ← → B A */
const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let kPos = 0;
document.addEventListener("keydown", e => {
  kPos = (e.key.toLowerCase() === KONAMI[kPos].toLowerCase()) ? kPos + 1 : (e.key === KONAMI[0] ? 1 : 0);
  if (kPos === KONAMI.length){ kPos = 0; mode("glitchy", 5000); print(t("t_konami"), "ok"); }
});

/* =========================================================
   K. ONDAS DO FUNDO (homenagem a "As Ondas": seis vozes, seis linhas)
   ========================================================= */
const cv = $("#waves"), ctx = cv.getContext("2d");
let W, H, DPR, waveAmp = 1, ampNow = 1;
function resize(){ DPR = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR; }
function drawWaves(time){
  ampNow += (waveAmp - ampNow) * 0.04;          // transição suave
  const css = getComputedStyle(document.body);
  const red = css.getPropertyValue("--red").trim() || "#B3283D";
  ctx.clearRect(0, 0, W, H);
  for (let v = 0; v < 6; v++){
    const base = H * (0.6 + v * 0.065), a = (12 + v * 6) * ampNow * DPR;
    const f = 0.0014 + v * 0.00035, sp = time * 0.00022 * (1 + v * 0.3);
    ctx.beginPath();
    for (let x = 0; x <= W; x += 8){
      const y = base + Math.sin(x * f + sp + v) * a + Math.sin(x * f * 2.3 - sp) * a * 0.35;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = v % 2 ? red : "#EDE9E3";
    ctx.globalAlpha = v % 2 ? 0.2 : 0.06;
    ctx.lineWidth = 1.2 * DPR;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
addEventListener("resize", resize); resize();

/* =========================================================
   L. VU METER
   ========================================================= */
const vu = $("#vu");
vu.innerHTML = "<span></span>".repeat(18);
const bars = $$("span", vu);
function updateVU(){
  const rock = document.body.classList.contains("rock");
  const level = rock ? 1 : player.playing ? 0.75 : 0.25;
  bars.forEach((b, i) => {
    const h = Math.min(100, (Math.random() * 0.6 + 0.4) * level * 100 * (0.6 + Math.sin(i / 2.5) * 0.4 + 0.4));
    b.style.height = Math.max(6, h) + "%";
  });
}

/* =========================================================
   M. LOOP PRINCIPAL (um requestAnimationFrame pra tudo)
   ========================================================= */
let last = performance.now(), vuClock = 0;
function loop(now){
  const dt = (now - last) / 1000; last = now;
  updateTimecode(now);
  if (player.playing){
    player.progress += dt / REAL_SECONDS;
    if (player.progress >= 1){ player.progress = 1; setPlaying(false); }
    drawProgress();
  }
  vuClock += dt; if (vuClock > 0.09){ vuClock = 0; updateVU(); }
  drawWaves(now);
  requestAnimationFrame(loop);
}
if (reduceMotion){ drawWaves(0); updateVU(); setInterval(() => updateTimecode(performance.now()), 1000); }
else requestAnimationFrame(loop);

/* =========================================================
   N. SCROLL: revelar seções e marcar a faixa ativa no menu
   ========================================================= */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) en.target.classList.add("in");
}), { threshold: 0.12 });
$$(".reveal").forEach(el => io.observe(el));

const navIO = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) $$(".tracks a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(s => navIO.observe(s));

$("#rewind").addEventListener("click", () => { scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

/* =========================================================
   O. START
   ========================================================= */
applyLang();
print(t("t_hello"));
})();
