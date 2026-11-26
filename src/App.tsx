import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  curiosity,
  editionMeta,
  football,
  hero,
  politicsBullets,
  politicsSource,
  techBullets,
  techSource,
  zapSummaryLines,
} from "./data/edition";

type IconName =
  | "arrow"
  | "bookmark"
  | "close"
  | "check"
  | "sliders"
  | "clock"
  | "external"
  | "code"
  | "globe"
  | "ball"
  | "bulb"
  | "music"
  | "play"
  | "share"
  | "book"
  | "chevron";
function Icon({
  name,
  size = 20,
  filled = false,
}: {
  name: IconName;
  size?: number;
  filled?: boolean;
}) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    bookmark: <path d="M6 4h12v17l-6-4-6 4z" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    check: <path d="m5 12 4 4L19 6" />,
    sliders: (
      <>
        <path d="M4 7h16M4 17h16" />
        <circle cx="9" cy="7" r="2.5" />
        <circle cx="15" cy="17" r="2.5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    external: <path d="M8 5H5v14h14v-3M12 5h7v7M10 14l9-9" />,
    code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" />,
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
    ball: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m12 8 4 3-1.5 4h-5L8 11zm0-5v5M3.5 9 8 11m8 0 4.5-2M6 19l3.5-4m5 0 3.5 4" />
      </>
    ),
    bulb: (
      <>
        <path d="M9 18h6m-6 3h6M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 2H9s0-1-1-2Z" />
        <path d="M12 7v4" />
      </>
    ),
    music: (
      <>
        <path d="M9 18V6l11-3v12M9 9l11-3" />
        <ellipse cx="6" cy="18" rx="3" ry="2.5" />
        <ellipse cx="17" cy="15" rx="3" ry="2.5" />
      </>
    ),
    play: <path d="m9 5 11 7-11 7z" />,
    share: (
      <>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m9 10 6-4M9 14l6 4" />
      </>
    ),
    book: (
      <>
        <path d="M12 6C8 3 4 4 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6 0-9 2Zm0 0v14" />
      </>
    ),
    chevron: <path d="m8 10 4 4 4-4" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
function Spark() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 1v30M1 16h30M5.4 5.4l21.2 21.2M5.4 26.6 26.6 5.4"
        stroke="currentColor"
        strokeWidth="5"
      />
    </svg>
  );
}

function Dialog({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key === "Tab") {
        const items = ref.current?.querySelectorAll<HTMLElement>(
          'button:not(:disabled), a[href], input, textarea, [tabindex="0"]',
        );
        if (!items?.length) return;
        const first = items[0],
          last = items[items.length - 1];
        if (
          e.shiftKey &&
          (document.activeElement === first || document.activeElement === ref.current)
        ) {
          e.preventDefault();
          last.focus();
        } else if (
          !e.shiftKey &&
          (document.activeElement === last || document.activeElement === ref.current)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, []);
  return (
    <div className="modal-backdrop" onClick={close}>
      <section
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={ref}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dialog-top">
          <span className="mini-brand">ponto.</span>
          <button className="icon-button" aria-label="Fechar" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

type Lesson = {
  id: string;
  theme: string;
  day: number;
  title: string;
  label: string;
  text: string;
  example: string;
  takeaway: string;
  color: string;
  icon: IconName;
};
const dailyLessons: Lesson[] = [
  {
    id: "financas",
    theme: "Finanças",
    day: 12,
    title: "Seu dinheiro também precisa de tempo.",
    label: "JUROS COMPOSTOS",
    text: "Nos juros compostos, o rendimento de hoje também passa a render amanhã. Tempo e constância fazem diferença.",
    example:
      "Pense em uma bola de neve: ela cresce sobre o que já acumulou. A mesma lógica também vale para dívidas.",
    takeaway: "Começar cedo vale mais do que esperar o momento perfeito.",
    color: "sage",
    icon: "bulb",
  },
  {
    id: "ingles",
    theme: "Inglês",
    day: 12,
    title: "One step at a time.",
    label: "UMA EXPRESSÃO POR DIA",
    text: "Um passo de cada vez.",
    example:
      "“Learning takes time. One step at a time.”\nAprender leva tempo. Um passo de cada vez.",
    takeaway: "Use para encorajar alguém diante de um desafio.",
    color: "peach",
    icon: "globe",
  },
  {
    id: "chines",
    theme: "Chinês",
    day: 12,
    title: "慢慢来",
    label: "MÀN MÀN LÁI",
    text: "Vá com calma. Sem pressa.",
    example: "“别着急，慢慢来。”\nBié zháojí, màn man lái.\nNão tenha pressa, vá com calma.",
    takeaway: "Uma forma gentil de dizer: respeite seu ritmo.",
    color: "lilac",
    icon: "globe",
  },
];
const cycleLessons: Record<string, Lesson> = {
  Programação: {
    id: "devops",
    theme: "Programação · DevOps",
    day: 3,
    title: "Integração contínua: pequenos passos, menos surpresas.",
    label: "O CICLO DA SEMANA",
    text: "Integração contínua (CI) é integrar mudanças pequenas ao código compartilhado com frequência, usando testes automáticos para detectar problemas cedo.",
    example:
      "É como revisar cada ingrediente enquanto você cozinha — em vez de descobrir que faltou sal só quando o jantar chega à mesa.",
    takeaway: "Integre pouco, teste sempre, descubra cedo.",
    color: "green",
    icon: "code",
  },
  IA: {
    id: "ia",
    theme: "Inteligência artificial",
    day: 3,
    title: "Uma boa resposta começa com um bom contexto.",
    label: "O CICLO DA SEMANA",
    text: "Um pedido claro informa à IA o objetivo, o contexto e o formato esperado. Isso reduz ambiguidades, mas não dispensa conferir a resposta.",
    example:
      "Em vez de “explique juros”, experimente “explique juros compostos a um iniciante, com um exemplo de R$ 100 e sem jargão”.",
    takeaway: "Dê contexto, peça um formato e verifique o resultado.",
    color: "green",
    icon: "bulb",
  },
  Música: {
    id: "teoria",
    theme: "Música · Teoria",
    day: 3,
    title: "Cada nota tem um lugar na escala.",
    label: "O CICLO DA SEMANA",
    text: "Os graus são posições de uma nota dentro de uma escala. Em Dó maior, Dó é o primeiro grau, Ré o segundo e Mi o terceiro.",
    example:
      "Pense no Dó–Ré–Mi. Você acabou de ouvir mentalmente os graus 1, 2 e 3. Não precisa de partitura para começar.",
    takeaway: "O grau diz onde a nota está — não apenas como ela se chama.",
    color: "green",
    icon: "music",
  },
};
const newsTopics = ["Tecnologia", "Política", "Futebol", "Curiosidade"];
const edition = editionMeta;
const reviewDay = [0, 4].includes(new Date(`${edition.date}T12:00:00`).getDay());
// Use the edition date, not the visit time: each edition keeps the same rotation.
const editionDay = Math.floor(
  (Date.parse(edition.date) - Date.parse(edition.rotationAnchor)) / 86400000,
);
function rotate<T>(items: T[], day: number): T {
  return items[((day % items.length) + items.length) % items.length];
}
const cycleNames: Record<string, string> = { Programação: "DevOps", IA: "IA", Música: "Música" };
const reviewQuestions = {
  Programação: {
    question: "Qual é a ideia central da integração contínua?",
    options: [
      "Acumular mudanças até o fim do mês",
      "Integrar e testar pequenas mudanças com frequência",
      "Eliminar todos os testes manuais",
    ],
    answer: 1,
    explanation: "Mudanças pequenas e testes frequentes ajudam a encontrar problemas mais cedo.",
  },
  IA: {
    question: "O que ajuda a obter uma resposta mais útil de uma IA?",
    options: [
      "Dar objetivo, contexto e formato, e verificar a resposta",
      "Pedir que a IA nunca admita incerteza",
      "Aceitar a primeira resposta sem conferir",
    ],
    answer: 0,
    explanation: "Contexto reduz ambiguidades, mas a resposta ainda precisa de verificação.",
  },
  Música: {
    question: "Na escala de Dó maior, qual é o terceiro grau?",
    options: ["Ré", "Mi", "Sol"],
    answer: 1,
    explanation: "Dó é o primeiro grau, Ré o segundo e Mi o terceiro. Pense no Dó–Ré–Mi.",
  },
};
const musicSelections = [
  {
    artist: "Fatoumata Diawara",
    track: "Nterini",
    origin: "Mali",
    genre: "Wassoulou / afro-pop",
    why: "Voz, guitarra e um convite a atravessar fronteiras. Um encerramento com a energia musical do Mali.",
  },
  {
    artist: "Ryuichi Sakamoto",
    track: "Aqua",
    origin: "Japão",
    genre: "Piano contemporâneo",
    why: "Um piano delicado que abre espaço para o silêncio. Para desacelerar depois de um dia de ideias.",
  },
  {
    artist: "DakhaBrakha",
    track: "Sho Z-Pod Duba",
    origin: "Ucrânia",
    genre: "Folk experimental",
    why: "Vozes e percussão reinventam o folclore ucraniano. Uma descoberta fora dos caminhos mais óbvios.",
  },
  {
    artist: "Arooj Aftab",
    track: "Mohabbat",
    origin: "Paquistão / EUA",
    genre: "Ghazal contemporâneo",
    why: "Uma voz suspensa entre tradição e experimentação. Ouça com calma e deixe a canção ocupar o espaço.",
  },
  {
    artist: "Mulatu Astatke",
    track: "Yègellé Tezeta",
    origin: "Etiópia",
    genre: "Ethio-jazz",
    why: "Melodias etíopes encontram o jazz em um groove hipnótico. Um novo ponto no seu mapa sonoro.",
  },
  {
    artist: "Lhasa de Sela",
    track: "La Frontera",
    origin: "México / Canadá",
    genre: "Folk / canção latino-americana",
    why: "Uma canção que cruza línguas e lugares. Para lembrar que boas histórias também viajam pela música.",
  },
  {
    artist: "Tim Bernardes",
    track: "Nascer, Viver, Morrer",
    origin: "Brasil",
    genre: "MPB / indie folk",
    why: "Uma canção sobre o tempo e os ciclos. O respiro que combina com um dia de pequenos aprendizados.",
  },
];
const music = rotate(musicSelections, editionDay);
const musicUrl = `https://open.spotify.com/search/${encodeURIComponent(`${music.artist} ${music.track}`)}`;

export default function App() {
  const [tab, setTab] = useState("Hoje");
  const [modal, setModal] = useState<"preferences" | "share" | null>(null);
  const [enabledNews, setEnabledNews] = useState(newsTopics);
  const [cycles, setCycles] = useState(["Programação", "IA", "Música"]);
  const [read, setRead] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [answering, setAnswering] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showAnswers, setShowAnswers] = useState(false);
  const cycleTopic = rotate(cycles, editionDay);
  const cycle = cycleLessons[cycleTopic];
  const cycleSchedule = Array.from({ length: cycles.length }, (_, offset) => ({
    when: ["Hoje", "Amanhã", "Depois"][offset],
    topic: rotate(cycles, editionDay + offset),
  }));
  const recentTopics = [
    ...new Set([-3, -2, -1].map((offset) => rotate(cycles, editionDay + offset))),
  ];
  const questions = recentTopics.map(
    (topic) => reviewQuestions[topic as keyof typeof reviewQuestions],
  );
  const cycleScheduleLabel = cycleSchedule
    .map((item) => `${item.when}: ${cycleNames[item.topic]}`)
    .join(" → ");
  const lessons = [...dailyLessons, cycle];
  const readCount = lessons.filter((l) => read.includes(l.id)).length;
  const toggleRead = (id: string) =>
    setRead((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
  const toggleSave = (id: string) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
  const saveButton = (id: string) => (
    <button
      className={`icon-button save-button ${saved.includes(id) ? "saved" : ""}`}
      aria-label={saved.includes(id) ? "Remover dos salvos" : "Salvar para depois"}
      aria-pressed={saved.includes(id)}
      onClick={() => toggleSave(id)}
    >
      <Icon name="bookmark" size={18} filled={saved.includes(id)} />
    </button>
  );
  const summary = `PONTO. · ${edition.label.toUpperCase()} · Edição ${edition.number}\n\nNO DIA\n• Tecnologia: ${zapSummaryLines.tech}\n• Política: ${zapSummaryLines.politics}\n• Futebol: ${zapSummaryLines.football}\n• Curiosidade: ${zapSummaryLines.curiosity}\n\nAPRENDA HOJE\n• Finanças: os juros também rendem.\n• Inglês: One step at a time.\n• Chinês: 慢慢来 — vá com calma.\n• ${cycle.theme}: ${cycle.takeaway}\n${cycleScheduleLabel}${reviewDay ? `\n\nEXERCÍCIO\nRevisão do rodízio: ${recentTopics.map((t) => cycleNames[t]).join(", ")}.` : ""}\n\nMÚSICA DO DIA\n${music.artist} — ${music.track} · ${music.origin}\n${musicUrl}\n\nAbrir edição completa: ${window.location.origin}${window.location.pathname}`;
  const lessonCard = (lesson: Lesson, wide = false) => (
    <article className={`lesson-card ${lesson.color} ${wide ? "cycle-card" : ""}`} key={lesson.id}>
      <div className="lesson-top">
        <span className="lesson-theme">
          <Icon name={lesson.icon} size={18} />
          {lesson.theme}
        </span>
        <span className="day-label">Dia {lesson.day.toString().padStart(2, "0")}</span>
      </div>
      <div className="lesson-main">
        <div className="lesson-explanation">
          <span className="eyebrow">{lesson.label}</span>
          <h3 className={lesson.id === "chines" ? "chinese" : ""}>{lesson.title}</h3>
          <p className="lesson-text">{lesson.text}</p>
        </div>
        <div className="lesson-example">
          <span className="tiny-label">
            {lesson.id === "ingles" || lesson.id === "chines" ? "NA PRÁTICA" : "UMA BOA ANALOGIA"}
          </span>
          <p>{lesson.example}</p>
        </div>
      </div>
      <div className="takeaway">
        <span>LEVE ISTO</span>
        <p>{lesson.takeaway}</p>
      </div>
      <div className="lesson-bottom">
        <button
          className={`read-button ${read.includes(lesson.id) ? "done" : ""}`}
          aria-pressed={read.includes(lesson.id)}
          onClick={() => toggleRead(lesson.id)}
        >
          <span className="read-check">
            {read.includes(lesson.id) && <Icon name="check" size={12} />}
          </span>
          {read.includes(lesson.id) ? "Lição lida" : "Marcar como lido"}
        </button>
        {saveButton(lesson.id)}
      </div>
    </article>
  );

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <button
            className="logo"
            aria-label="ponto. — edição de hoje"
            onClick={() => {
              setTab("Hoje");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <Spark />
            <span>ponto.</span>
          </button>
          <nav aria-label="Principal">
            {["Hoje", "Trilhas", "Salvos"].map((item) => (
              <button
                className={`nav-link ${tab === item ? "active" : ""}`}
                key={item}
                onClick={() => {
                  setTab(item);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                {item === "Salvos" && <Icon name="bookmark" size={15} />}
                {item}
                {item === "Salvos" && saved.length > 0 && (
                  <span className="count">{saved.length}</span>
                )}
              </button>
            ))}
          </nav>
          <button className="edition-button" onClick={() => setModal("preferences")}>
            <Icon name="sliders" size={17} />
            <span>Sua edição</span>
            <span className="avatar">L</span>
          </button>
        </div>
      </header>
      <main className="main-content">
        <div className="edition-bar">
          <div className="edition-date">
            <span className="live-dot" />
            {edition.label}
            <span className="vertical-divider" />
            <span className="cycle-label">
              Ciclo: <strong>{cycle.theme}</strong>
            </span>
          </div>
          <span className="edition-detail">
            {reviewDay ? "Dia de revisão" : "Exercício amanhã"}
            <span>·</span>3ª lição da semana
          </span>
        </div>
        {tab === "Hoje" && (
          <>
            <section className="welcome">
              <div>
                <span className="eyebrow">SEU RITUAL DE CURIOSIDADE</span>
                <h1>
                  Um pouco do mundo.
                  <br className="mobile-break" /> Um pouco mais de você<span>.</span>
                </h1>
                <p>Informe-se, aprenda algo novo e termine com uma boa música.</p>
              </div>
              <button
                className="share-button"
                onClick={() => {
                  setCopied(false);
                  setModal("share");
                }}
              >
                <Icon name="share" size={16} />
                Versão Zap
                <Icon name="external" size={13} />
              </button>
            </section>
            <div className="daily-nav">
              <span>NA EDIÇÃO DE HOJE</span>
              <a href="#atualidades">
                01 <strong>Atualidades</strong>
              </a>
              <a href="#aprenda">
                02 <strong>Aprenda hoje</strong>
              </a>
              {reviewDay && (
                <a href="#exercicio">
                  03 <strong>Exercício</strong>
                </a>
              )}
              <a href="#musica">
                {reviewDay ? "04" : "03"} <strong>Música do dia</strong>
              </a>
              <span className="demo-label">Fontes públicas · {edition.label}</span>
            </div>
            <section className="daily-hero" aria-labelledby="hero-title">
              <div className="hero-content">
                <div className="hero-eyebrow">
                  <span className="live-dot" />O PONTO DO DIA
                  <span className="hero-category">{hero.category}</span>
                </div>
                <h2 id="hero-title">{hero.title}</h2>
                <p className="hero-context">{hero.context}</p>
                <div className="why-matters">
                  <Icon name="bulb" size={18} />
                  <div>
                    <span>POR QUE IMPORTA</span>
                    <p>{hero.whyItMatters}</p>
                  </div>
                </div>
                <div className="hero-bottom">
                  <a href={hero.sourceUrl} target="_blank" rel="noreferrer">
                    {hero.sourceLabel} <Icon name="external" size={12} />
                  </a>
                  <span>{hero.readTime}</span>
                  {saveButton("hero")}
                </div>
              </div>
              <div className="hero-image">
                <img src={hero.image} alt={hero.imageAlt} />
                <span className="image-caption">{hero.imageCaption}</span>
                <span className="photo-credit">{hero.photoCredit}</span>
              </div>
            </section>

            <section id="atualidades" className="news-section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow section-index">01 / PARA SE SITUAR</span>
                  <h2>
                    O mundo, em poucos pontos<span>.</span>
                  </h2>
                </div>
                <p>O essencial. Sem rolar um feed infinito.</p>
              </div>
              <div className="news-grid">
                {enabledNews.includes("Tecnologia") && (
                  <article className="news-block tech">
                    <div className="block-heading">
                      <span className="category-icon">
                        <Icon name="code" />
                      </span>
                      <h3>Tecnologia</h3>
                      <span className="block-tag">EM MOVIMENTO</span>
                    </div>
                    <ul className="news-bullets">
                      {techBullets.map((item) => (
                        <li key={item.title}>
                          <strong>{item.title}</strong> {item.text}
                        </li>
                      ))}
                    </ul>
                    <div className="block-source">
                      {techSource.label}{" "}
                      {techSource.links.map((link, i) => (
                        <span key={link.url}>
                          {i > 0 && " · "}
                          <a href={link.url} target="_blank" rel="noreferrer">
                            {link.name} <Icon name="external" size={11} />
                          </a>
                        </span>
                      ))}
                    </div>
                  </article>
                )}
                {enabledNews.includes("Política") && (
                  <article className="news-block politics">
                    <div className="block-heading">
                      <span className="category-icon">
                        <Icon name="globe" />
                      </span>
                      <h3>Política</h3>
                      <span className="block-tag">BRASIL + MUNDO</span>
                    </div>
                    <ul className="news-bullets">
                      {politicsBullets.map((item) => (
                        <li key={item.title}>
                          <span className="region-tag">{item.region}</span>
                          <strong>{item.title}</strong> {item.text}
                        </li>
                      ))}
                    </ul>
                    <div className="block-source">
                      {politicsSource.label}{" "}
                      <a href={politicsSource.url} target="_blank" rel="noreferrer">
                        {politicsSource.name} <Icon name="external" size={11} />
                      </a>
                    </div>
                  </article>
                )}
                {enabledNews.includes("Futebol") && (
                  <article className="news-block football">
                    <div className="block-heading">
                      <span className="category-icon">
                        <Icon name="ball" />
                      </span>
                      <h3>Futebol</h3>
                      <span className="block-tag">{football.tag}</span>
                    </div>
                    <div className="football-example">
                      <strong>{football.noticeTitle}</strong>
                      <p>{football.noticeText}</p>
                    </div>
                    <p className="football-highlight">{football.highlight}</p>
                    <div className="football-bottom">
                      <div>
                        <span className="tiny-label">TABELA · TOPO</span>
                        {football.table.map((row) => (
                          <p key={row.team}>
                            {row.pos}º {row.team} <strong>{row.pts} pts</strong>
                          </p>
                        ))}
                      </div>
                      <div>
                        <span className="tiny-label">{football.nextMatch.label}</span>
                        <p>{football.nextMatch.fixture}</p>
                        <small>{football.nextMatch.detail}</small>
                      </div>
                    </div>
                    <div className="block-source">
                      Fonte{" "}
                      <a href={football.sourceUrl} target="_blank" rel="noreferrer">
                        {football.sourceName} <Icon name="external" size={11} />
                      </a>
                    </div>
                  </article>
                )}
                {enabledNews.includes("Curiosidade") && (
                  <article className="news-block curiosity">
                    <div className="block-heading">
                      <span className="category-icon">
                        <Icon name="bulb" />
                      </span>
                      <h3>Curiosidade</h3>
                      <span className="block-tag">FORA DO ÓBVIO</span>
                    </div>
                    <h4>{curiosity.title}</h4>
                    <p>{curiosity.body}</p>
                    <div className="curiosity-note">{curiosity.note}</div>
                    <div className="block-source">
                      1 min de descoberta{" "}
                      <a href={curiosity.sourceUrl} target="_blank" rel="noreferrer">
                        {curiosity.sourceName} <Icon name="external" size={11} />
                      </a>
                    </div>
                  </article>
                )}
              </div>
              {enabledNews.length === 0 && (
                <div className="empty-state">
                  <Icon name="globe" size={28} />
                  <h3>Hoje, o foco é aprender.</h3>
                  <p>As notícias estão pausadas. Você pode reativá-las em Sua edição.</p>
                  <button className="text-button" onClick={() => setModal("preferences")}>
                    Ajustar meus assuntos <Icon name="arrow" size={16} />
                  </button>
                </div>
              )}
            </section>

            <section id="aprenda" className="learning-section">
              <div className="section-heading learning-heading">
                <div>
                  <span className="eyebrow section-index">02 / UM POUCO MELHOR A CADA DIA</span>
                  <h2>
                    Aprenda hoje<span>.</span>
                  </h2>
                  <p>Pequenas lições. Conhecimento que fica.</p>
                </div>
                <div className="daily-progress">
                  <span className="progress-fraction">
                    {readCount}
                    <span> / 4</span>
                  </span>
                  <div>
                    <strong>
                      {readCount === 4 ? "Ritual de aprendizado completo" : "lições lidas hoje"}
                    </strong>
                    <div className="progress-dashes">
                      {lessons.map((l) => (
                        <span key={l.id} className={read.includes(l.id) ? "complete" : ""} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="daily-lessons">{dailyLessons.map((l) => lessonCard(l))}</div>
              <div className="cycle-section-label">
                <span>
                  <span className="live-dot" />
                  NO RODÍZIO DE HOJE
                </span>
                <span className="rotation-schedule">{cycleScheduleLabel}</span>
              </div>
              {lessonCard(cycle, true)}
              <div className="personalize-strip">
                <span>
                  <Icon name="sliders" size={17} />
                  Seu ritmo. Seus interesses. Seu ponto.
                </span>
                <button onClick={() => setModal("preferences")}>
                  Ajustar minha edição <Icon name="arrow" size={17} />
                </button>
              </div>
            </section>

            {reviewDay && (
              <section id="exercicio" className="review-section">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">03 / EXERCÍCIO · REVISÃO DO CICLO</span>
                    <h2>
                      Uma pausa para fixar<span>.</span>
                    </h2>
                    <p>
                      Rodízio dos últimos 3 dias:{" "}
                      {recentTopics.map((t) => cycleNames[t]).join(" · ")}. Sem nota, sem pressa.
                    </p>
                  </div>
                  <Icon name="book" size={34} />
                </div>
                {!answering ? (
                  <button className="dark-button" onClick={() => setAnswering(true)}>
                    Responder <Icon name="arrow" size={17} />
                  </button>
                ) : (
                  <div className="questions">
                    {questions.map((q, i) => (
                      <fieldset key={q.question}>
                        <legend>
                          {i + 1}. {q.question}
                        </legend>
                        {q.options.map((option, index) => (
                          <label key={option}>
                            <input
                              type="radio"
                              name={`question-${i}`}
                              checked={answers[i] === index}
                              onChange={() => setAnswers((prev) => ({ ...prev, [i]: index }))}
                            />
                            {option}
                          </label>
                        ))}
                        {showAnswers && (
                          <p className="answer-explanation">
                            {answers[i] === q.answer
                              ? "Isso mesmo! "
                              : "Resposta: " + q.options[q.answer] + ". "}
                            {q.explanation}
                          </p>
                        )}
                      </fieldset>
                    ))}
                    <button
                      className="dark-button"
                      disabled={Object.keys(answers).length < questions.length}
                      onClick={() => setShowAnswers(!showAnswers)}
                    >
                      {showAnswers ? "Recolher gabarito" : "Conferir gabarito"}
                      <Icon name="chevron" size={17} />
                    </button>
                  </div>
                )}
              </section>
            )}
            <section id="musica" className="music-section">
              <div className="record" aria-hidden="true">
                <div className="record-label">
                  <Spark />
                </div>
              </div>
              <div className="music-copy">
                <span className="eyebrow">
                  <Icon name="music" size={14} />
                  {reviewDay ? "04" : "03"} / MÚSICA DO DIA
                </span>
                <h2>
                  Para terminar, aperte o play<span>.</span>
                </h2>
                <div className="track-name">
                  {music.artist} <span>—</span> {music.track}
                </div>
                <span className="track-origin">
                  {music.origin.toLocaleUpperCase("pt-BR")} ·{" "}
                  {music.genre.toLocaleUpperCase("pt-BR")}
                </span>
                <p>{music.why}</p>
                <span className="music-next">
                  Uma nova parada a cada edição · Amanhã:{" "}
                  {rotate(musicSelections, editionDay + 1).origin}
                </span>
              </div>
              <a className="listen-button" href={musicUrl} target="_blank" rel="noreferrer">
                <Icon name="play" size={15} filled />
                Ouvir a música
                <Icon name="external" size={13} />
              </a>
            </section>
            <div className="end-note">
              <Spark />
              <p>Por hoje, é isso. O resto pode esperar.</p>
              <span>Amanhã tem um novo ponto de partida.</span>
            </div>
          </>
        )}
        {tab === "Trilhas" && (
          <section className="trails-view">
            <span className="eyebrow">PASSO A PASSO, TODOS OS DIAS</span>
            <h1>
              Seu conhecimento,
              <br />
              em construção<span>.</span>
            </h1>
            <p className="view-description">
              Três lições diárias e um tema em rodízio. Seu ritmo importa mais que a velocidade.
            </p>
            <div className="trails-summary">
              <Icon name="book" size={25} />
              <div>
                <strong>{readCount} de 4 lições concluídas nesta edição</strong>
                <span>Progresso desta visita · edição {edition.number}</span>
              </div>
              <a href="#trilhas-hoje" className="text-button">
                Continuar aprendendo <Icon name="arrow" size={17} />
              </a>
            </div>
            <div id="trilhas-hoje" className="daily-lessons">
              {dailyLessons.map((l) => lessonCard(l))}
            </div>
            <div className="cycle-section-label">
              <span>SEU CICLO ATUAL</span>
              <span className="rotation-schedule">{cycleScheduleLabel}</span>
            </div>
            {lessonCard(cycle, true)}
            <div className="personalize-strip">
              <span>O próximo aprendizado começa com a sua curiosidade.</span>
              <button onClick={() => setModal("preferences")}>
                Ajustar minhas trilhas <Icon name="arrow" size={17} />
              </button>
            </div>
          </section>
        )}
        {tab === "Salvos" && (
          <section className="saved-view">
            <span className="eyebrow">PARA VOLTAR COM CALMA</span>
            <h1>
              O que fica com você<span>.</span>
            </h1>
            <p className="view-description">Suas leituras e lições guardadas nesta visita.</p>
            {saved.length === 0 ? (
              <div className="empty-state">
                <Icon name="bookmark" size={28} />
                <h3>Um ponto de volta para boas ideias.</h3>
                <p>Use o marcador do destaque ou das lições para encontrá-los aqui.</p>
                <button className="dark-button" onClick={() => setTab("Hoje")}>
                  Voltar para hoje <Icon name="arrow" size={17} />
                </button>
              </div>
            ) : (
              <>
                <div className="daily-lessons">
                  {Object.values({
                    ...Object.fromEntries(dailyLessons.map((l) => [l.id, l])),
                    ...Object.fromEntries(Object.values(cycleLessons).map((l) => [l.id, l])),
                  })
                    .filter((l) => saved.includes(l.id))
                    .map((l) => lessonCard(l))}
                </div>
                {saved.includes("hero") && (
                  <article className="saved-story">
                    <span className="eyebrow">O PONTO DO DIA · TECNOLOGIA</span>
                    <h2>A inteligência artificial está ficando mais perto. E mais pessoal.</h2>
                    <p>
                      Modelos no próprio aparelho abrem uma nova conversa sobre privacidade e
                      acesso.
                    </p>
                    <div>
                      <a
                        className="text-button"
                        href="https://www.apple.com/newsroom/2024/06/introducing-apple-intelligence-for-iphone-ipad-and-mac/"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Ler na fonte <Icon name="external" size={15} />
                      </a>
                      {saveButton("hero")}
                    </div>
                  </article>
                )}
              </>
            )}
          </section>
        )}
        <footer>
          <button
            className="logo"
            onClick={() => {
              setTab("Hoje");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Voltar ao início"
          >
            <Spark />
            <span>ponto.</span>
          </button>
          <span>Uma visita. Um dia. Novas perspectivas.</span>
          <div>
            <span>Edição {edition.number} · conteúdo curado com fontes públicas</span>
            <span>© 2025 ponto.</span>
          </div>
        </footer>
      </main>
      {modal === "preferences" && (
        <Dialog title="Personalizar sua edição" close={() => setModal(null)}>
          <span className="eyebrow">SUA ROTINA, DO SEU JEITO</span>
          <h2>
            O que faz parte
            <br />
            do seu dia<span>?</span>
          </h2>
          <p className="dialog-description">
            Escolha o que acompanhar. As lições essenciais e a música do dia continuam com você.
          </p>
          <div className="preference-group">
            <h3>
              Notícias <span>Escolha seus assuntos</span>
            </h3>
            <div className="preference-options">
              {newsTopics.map((topic) => (
                <button
                  key={topic}
                  aria-pressed={enabledNews.includes(topic)}
                  className={enabledNews.includes(topic) ? "chosen" : ""}
                  onClick={() =>
                    setEnabledNews((prev) =>
                      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic],
                    )
                  }
                >
                  {topic}
                  <span className="option-check">
                    {enabledNews.includes(topic) && <Icon name="check" size={13} />}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="preference-group">
            <h3>
              Aprendizado <span>Um pouco todos os dias</span>
            </h3>
            <div className="fixed-topics">
              {["Finanças", "Inglês", "Chinês"].map((t) => (
                <span key={t}>
                  {t}
                  <small>DIÁRIO</small>
                </span>
              ))}
            </div>
            <span className="tiny-label rotation-hint">NO RODÍZIO · MANTENHA AO MENOS UM</span>
            <div className="preference-options">
              {["Programação", "IA", "Música"].map((topic) => (
                <button
                  key={topic}
                  className={cycles.includes(topic) ? "chosen" : ""}
                  aria-pressed={cycles.includes(topic)}
                  disabled={cycles.length === 1 && cycles.includes(topic)}
                  onClick={() => {
                    setCycles((prev) =>
                      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic],
                    );
                    setAnswers({});
                    setShowAnswers(false);
                    setAnswering(false);
                  }}
                >
                  {topic}
                  <span className="option-check">
                    {cycles.includes(topic) && <Icon name="check" size={13} />}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="always-music">
            <Icon name="music" size={17} />
            <span>Música do dia</span>
            <small>SEMPRE NA EDIÇÃO</small>
          </div>
          <button className="dark-button full-width" onClick={() => setModal(null)}>
            Esse é meu ponto. <Icon name="check" size={17} />
          </button>
          <small className="session-note">Preferências e progresso valem para esta visita.</small>
        </Dialog>
      )}
      {modal === "share" && (
        <Dialog title="Versão Zap da edição" close={() => setModal(null)}>
          <span className="eyebrow">A ROTINA TAMBÉM VAI NO BOLSO</span>
          <h2>
            Seu ponto.
            <br />
            Em poucas linhas<span>.</span>
          </h2>
          <p className="dialog-description">
            Um resumo leve para o WhatsApp, com o link da edição completa.
          </p>
          <pre className="zap-preview">{summary}</pre>
          <a
            className="dark-button full-width"
            href={`https://wa.me/?text=${encodeURIComponent(summary)}`}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="share" size={17} />
            Enviar pelo WhatsApp
            <Icon name="external" size={14} />
          </a>
          <button
            className="copy-button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(summary);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
          >
            {copied ? "Resumo copiado" : "Copiar resumo"}
          </button>
          <span role="status" className="session-note">
            {copied
              ? "Pronto para colar na sua conversa."
              : "Você também pode selecionar o texto acima."}
          </span>
        </Dialog>
      )}
    </div>
  );
}
