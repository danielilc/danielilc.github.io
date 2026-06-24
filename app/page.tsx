"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

/*
 * All portfolio content lives beside the UI on purpose: the page ships as one
 * compact client component and remains easy to personalise before submission.
 */
const profile = {
  name: "Danielius Ilčišin",
  shortName: "DI",
  email: "danielius.ilcisin@gmail.com",
  github: "https://github.com/danielilc",
  linkedin:
    "https://www.linkedin.com/in/danielius-il%C4%8Di%C5%A1in-8b895935b/",
  cv: "/danielius-ilcisin-academic-cv.pdf",
};

const focusAreas = [
  "[Computer Science]",
  "[Hardware Engineering]",
  "[Environmental Research]",
];

const skills = [
  {
    index: "01",
    title: "Software",
    description: "Systems, automation, and reproducible analysis.",
    items: ["Python", "C++", "Git", "JavaScript"],
  },
  {
    index: "02",
    title: "Hardware",
    description: "From a breadboard signal to a field-ready prototype.",
    items: ["Arduino", "Raspberry Pi", "Circuit Design", "Sensor Calibration"],
  },
  {
    index: "03",
    title: "Science",
    description: "Questions translated into measurable experiments.",
    items: ["Data Analysis", "Field Research", "Statistics", "Technical Writing"],
  },
];

type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  abstract: string;
  hypothesis: string;
  hardware: string[];
  tags: string[];
  code: string;
  chartTitle: string;
  chartUnit: string;
  chartLabels: string[];
  chartData: number[];
  result: string;
};

const projects: Project[] = [
  {
    id: "greenhouse-node",
    number: "P.01",
    title: "Autonomous Greenhouse Node",
    category: "Embedded systems / Arduino",
    status: "Prototype v2",
    summary:
      "A low-power controller that stabilises a micro-greenhouse and logs every intervention for later analysis.",
    abstract:
      "A compact sensing and control node records temperature, humidity, and soil moisture, then activates ventilation or irrigation only when a rolling baseline indicates that intervention is needed.",
    hypothesis:
      "Closed-loop control using a moving average will reduce unnecessary watering events while keeping soil moisture inside the target range more consistently than a fixed daily schedule.",
    hardware: [
      "Arduino Nano 33 IoT",
      "Capacitive soil sensor",
      "BME280 temperature / humidity sensor",
      "MOSFET pump driver + 5 V pump",
      "MicroSD data logger",
    ],
    tags: ["C++", "Arduino", "Control Logic", "CSV"],
    code: `const float target = 42.0;\nconst float tolerance = 3.5;\n\nvoid regulate(float moisture) {\n  if (movingAverage(moisture) < target - tolerance) {\n    pump.pulse(1200);        // calibrated 18 ml dose\n    logEvent("IRRIGATION");\n  }\n}`,
    chartTitle: "Soil moisture stability",
    chartUnit: "%",
    chartLabels: ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00"],
    chartData: [38, 41, 43, 42, 40, 44],
    result:
      "Early bench tests kept readings within a ±3.1% band across six hours. The next iteration will compare this controller against a fixed schedule over fourteen days.",
  },
  {
    id: "riverwatch",
    number: "P.02",
    title: "RiverWatch Field Kit",
    category: "Environmental sensing / Data",
    status: "Field pilot",
    summary:
      "A portable water-quality station that turns scattered field measurements into a traceable ecological dataset.",
    abstract:
      "A Raspberry Pi-based field kit synchronises temperature, turbidity, conductivity, and GPS readings into a single timestamped record, reducing transcription errors during repeated sampling.",
    hypothesis:
      "Turbidity will rise measurably downstream after rainfall, while conductivity will remain comparatively stable; paired upstream/downstream sampling can isolate this short-term disturbance.",
    hardware: [
      "Raspberry Pi Zero 2 W",
      "DS18B20 waterproof probe",
      "Analog turbidity sensor + ADC",
      "Conductivity probe",
      "GPS receiver + sealed enclosure",
    ],
    tags: ["Python", "Raspberry Pi", "Pandas", "Ecology"],
    code: `async def sample_station(site):\n    readings = await sensors.collect(samples=20)\n    row = {\n        "site": site,\n        "turbidity": median(readings.turbidity),\n        "temperature": mean(readings.temperature),\n    }\n    await dataset.append(validate(row))`,
    chartTitle: "Turbidity after rainfall",
    chartUnit: "NTU",
    chartLabels: ["−24 h", "−6 h", "0 h", "+6 h", "+12 h", "+24 h"],
    chartData: [7, 8, 9, 23, 17, 11],
    result:
      "A six-point pilot produced complete, timestamped records with no manual re-entry. The plotted values are a synthetic interface dataset; calibrated field results will replace them after validation.",
  },
];

const timeline = [
  {
    date: "2026 · NOW",
    title: "Iterating the RiverWatch enclosure",
    detail:
      "Improving water resistance, cable strain relief, and a field calibration checklist.",
    meta: "BUILD LOG 018",
  },
  {
    date: "2026 · MAY",
    title: "First multi-sensor dataset",
    detail:
      "Unified four asynchronous sensors into one validated and timestamped schema.",
    meta: "DATA LOG 011",
  },
  {
    date: "2026 · MAR",
    title: "Greenhouse controller bench test",
    detail:
      "Tested hysteresis thresholds and measured the delivered volume of each pump pulse.",
    meta: "TEST LOG 007",
  },
  {
    date: "2025 · DEC",
    title: "From software to physical systems",
    detail:
      "Started documenting electronics experiments with schematics, assumptions, and failure notes.",
    meta: "ORIGIN 001",
  },
];

const terminalCommands: Record<string, string[]> = {
  help: [
    "AVAILABLE COMMANDS",
    "help    list available commands",
    "skills  render the engineering stack",
    "mit     open a note for the admissions team",
    "about   identify this terminal",
    "clear   clear the output",
  ],
  skills: [
    "SYSTEMS MAP / CURRENT WORKING SET",
    "",
    "Python        █████████░  analysis + automation",
    "C++           ████████░░  embedded systems",
    "Electronics   ███████░░░  prototype + measurement",
    "Fieldwork     ███████░░░  observe + document",
    "Curiosity     ██████████  always at full power",
  ],
  mit: [
    "TRANSMISSION TO MIT ADMISSIONS // READY",
    "",
    "I do not see software, hardware, and nature as separate fields.",
    "I see one question: how can careful engineering help us understand",
    "and improve the systems we live inside? I am ready to keep testing.",
  ],
  about: [
    "DILAB terminal v1.0",
    "A small interface for a student who learns by building, measuring,",
    "breaking assumptions, and documenting what changed.",
  ],
};

function ArrowIcon({ down = false }: { down?: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="16"
      height="16"
      fill="none"
      aria-hidden="true"
      className={down ? "rotate-90" : ""}
    >
      <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
      <path d="M7 5h-2v10h10v-2M10 4h6v6M9 11l7-7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
      <span>{index}</span>
      <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
      {children}
    </p>
  );
}

/* Lightweight typewriter: no animation dependency, and reduced-motion users get static text. */
function Typewriter() {
  const [areaIndex, setAreaIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setText(focusAreas[0]));
      return () => window.cancelAnimationFrame(frame);
    }

    const word = focusAreas[areaIndex];
    const complete = text === word;
    const empty = text === "";
    const delay = complete ? 1300 : empty && deleting ? 220 : deleting ? 35 : 64;

    const timer = window.setTimeout(() => {
      if (complete) {
        setDeleting(true);
      } else if (empty && deleting) {
        setDeleting(false);
        setAreaIndex((current) => (current + 1) % focusAreas.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [areaIndex, deleting, text]);

  return (
    <span className="inline-flex min-h-[1.4em] items-center font-mono text-accent">
      {text}
      <span className="type-cursor ml-1 h-[0.9em] w-[2px] bg-accent" aria-hidden="true" />
    </span>
  );
}

function CircuitDiagram({ variant = 0 }: { variant?: number }) {
  return (
    <svg
      viewBox="0 0 560 250"
      className="h-full w-full"
      role="img"
      aria-label={variant === 0 ? "Greenhouse controller circuit diagram" : "River sensor network diagram"}
    >
      <defs>
        <linearGradient id={`trace-${variant}`} x1="0" x2="1">
          <stop offset="0" stopColor="#10b981" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="#10b981" />
          <stop offset="1" stopColor="#10b981" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#22352f" strokeWidth="1">
        <path d="M0 38h560M0 88h560M0 138h560M0 188h560M70 0v250M170 0v250M270 0v250M370 0v250M470 0v250" />
      </g>
      <g fill="none" stroke={`url(#trace-${variant})`} strokeWidth="1.5">
        {variant === 0 ? (
          <>
            <path d="M55 180h92v-70h110v-45h120v70h128" />
            <path d="M147 180v38h188v-83" />
            <path d="M257 110v55h76" />
          </>
        ) : (
          <>
            <path d="M42 70h105v52h88v62h118v-74h165" />
            <path d="M147 122v78h58" />
            <path d="M353 184h80v-52" />
          </>
        )}
      </g>
      <g fill="#0b1713" stroke="#10b981" strokeWidth="1.5">
        {(variant === 0
          ? [[55, 180], [147, 110], [257, 65], [377, 135], [505, 135], [335, 218]]
          : [[42, 70], [147, 122], [235, 184], [353, 110], [518, 110], [433, 132]]
        ).map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i === 2 ? 7 : 4} />
        ))}
      </g>
      <g fill="#7a9389" fontFamily="monospace" fontSize="10" letterSpacing="1">
        <text x="34" y="28">INPUT_ARRAY</text>
        <text x="438" y="229">SIGNAL_OK</text>
        <text x="228" y="98">MCU_{variant === 0 ? "01" : "02"}</text>
      </g>
    </svg>
  );
}

function tokeniseCode(line: string) {
  const tokenPattern = /(\/\/.*$|#.*$|"[^"\n]*"|'[^'\n]*'|\b(?:const|float|void|if|def|async|await|return|true|false)\b|\b\d+(?:\.\d+)?\b)/g;
  return line.split(tokenPattern).filter(Boolean).map((token, index) => {
    let className = "text-[#c8d4cf]";
    if (token.startsWith("//") || token.startsWith("#")) className = "text-[#60766e]";
    else if (/^(const|float|void|if|def|async|await|return|true|false)$/.test(token)) className = "text-[#7dd3fc]";
    else if (/^["']/.test(token)) className = "text-[#a7f3d0]";
    else if (/^\d/.test(token)) className = "text-[#fcd34d]";
    return <span className={className} key={`${token}-${index}`}>{token}</span>;
  });
}

function CodeSnippet({ code }: { code: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-[#070b0a]">
      <div className="flex h-10 items-center justify-between border-b border-line px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        <span>control_loop</span>
        <span className="text-accent">read only</span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-6 sm:p-5 sm:text-xs">
        <code>
          {code.split("\n").map((line, index) => (
            <span className="block" key={index}>
              <span className="mr-5 inline-block w-4 select-none text-right text-[#3f514a]">{index + 1}</span>
              {tokeniseCode(line)}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

function ProjectChart({ project }: { project: Project }) {
  const width = 520;
  const height = 210;
  const padding = 30;
  const min = Math.min(...project.chartData) - 3;
  const max = Math.max(...project.chartData) + 3;
  const points = project.chartData.map((value, index) => {
    const x = padding + (index / (project.chartData.length - 1)) * (width - padding * 2);
    const y = height - padding - ((value - min) / (max - min)) * (height - padding * 2);
    return { x, y, value };
  });
  const line = points.map((point) => `${point.x},${point.y}`).join(" ");
  const area = `${padding},${height - padding} ${line} ${width - padding},${height - padding}`;

  return (
    <div className="rounded-xl border border-line bg-[#080e0c] p-4 sm:p-5">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Data visualisation</p>
          <h4 className="mt-1 text-sm font-medium text-foreground">{project.chartTitle}</h4>
        </div>
        <span className="font-mono text-[10px] text-accent">UNIT / {project.chartUnit}</span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label={`${project.chartTitle} line chart`}>
        <g stroke="#1b2a25" strokeWidth="1">
          {[0, 1, 2, 3].map((lineIndex) => {
            const y = padding + lineIndex * ((height - padding * 2) / 3);
            return <line key={lineIndex} x1={padding} y1={y} x2={width - padding} y2={y} />;
          })}
        </g>
        <polygon points={area} fill="#10b981" opacity="0.08" />
        <polyline points={line} fill="none" stroke="#10b981" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        {points.map((point, index) => (
          <g key={index}>
            <circle cx={point.x} cy={point.y} r="4" fill="#09100e" stroke="#34d399" strokeWidth="2" />
            <text x={point.x} y={height - 8} textAnchor="middle" fill="#63786f" fontFamily="monospace" fontSize="9">
              {project.chartLabels[index]}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    closeButton.current?.focus();
    document.body.classList.add("modal-open");

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.classList.remove("modal-open");
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div className="modal-shell fixed inset-0 z-[100] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-5" role="presentation" onMouseDown={onClose}>
      <article
        className="modal-panel relative max-h-[95svh] w-full max-w-6xl overflow-y-auto rounded-t-2xl border border-line bg-[#0b100e] shadow-[0_0_80px_rgba(16,185,129,0.12)] sm:rounded-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-[#0b100e]/95 px-5 py-4 backdrop-blur sm:px-8">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">Academic case / {project.number}</p>
            <h2 id="project-dialog-title" className="mt-1 truncate text-lg font-semibold text-foreground sm:text-xl">{project.title}</h2>
          </div>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-xl text-muted transition hover:border-accent/60 hover:text-accent"
            aria-label="Close project case study"
          >
            ×
          </button>
        </header>

        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-10">
          <div>
            <SectionLabel index="01">Abstract</SectionLabel>
            <p className="text-sm leading-7 text-[#a6b6af]">{project.abstract}</p>

            <div className="mt-9">
              <SectionLabel index="02">Hypothesis</SectionLabel>
              <p className="border-l border-accent/60 pl-5 text-sm leading-7 text-foreground">{project.hypothesis}</p>
            </div>

            <div className="mt-9">
              <SectionLabel index="03">Hardware setup</SectionLabel>
              <ul className="space-y-3">
                {project.hardware.map((item, index) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#a6b6af]">
                    <span className="mt-0.5 font-mono text-[10px] text-accent">0{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <SectionLabel index="04">Implementation</SectionLabel>
            <CodeSnippet code={project.code} />
            <div className="mt-8">
              <SectionLabel index="05">Observed data</SectionLabel>
              <ProjectChart project={project} />
            </div>
            <div className="mt-7 rounded-xl border border-accent/20 bg-accent/[0.045] p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">Current conclusion</p>
              <p className="mt-3 text-sm leading-6 text-[#a6b6af]">{project.result}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

function Terminal() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<string[]>([
    "DILAB terminal v1.0 — type ‘help’ to inspect the system.",
  ]);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight, behavior: "smooth" });
  }, [history]);

  function execute(event: React.FormEvent) {
    event.preventDefault();
    const input = command.trim().toLowerCase();
    if (!input) return;
    setCommand("");

    if (input === "clear") {
      setHistory([]);
      return;
    }

    const response = terminalCommands[input] ?? [
      `command not found: ${input}`,
      "type ‘help’ for the command index",
    ];
    setHistory((current) => [...current, `visitor@dilab:~$ ${input}`, ...response]);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#060908] shadow-2xl shadow-black/30">
      <div className="flex h-11 items-center justify-between border-b border-line px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-[#ff6b6b]/70" />
          <span className="size-2 rounded-full bg-[#f6c85f]/70" />
          <span className="size-2 rounded-full bg-accent/70" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">guest_session.sh</span>
      </div>
      <div ref={outputRef} className="terminal-output h-64 overflow-y-auto p-4 font-mono text-[11px] leading-5 sm:p-5 sm:text-xs" aria-live="polite">
        {history.map((line, index) => (
          <p key={`${line}-${index}`} className={line.startsWith("visitor@") ? "mt-3 text-accent" : line.includes("█") ? "whitespace-pre text-[#9bd8c2]" : "min-h-5 text-[#82978e]"}>
            {line || "\u00A0"}
          </p>
        ))}
      </div>
      <form onSubmit={execute} className="flex items-center gap-2 border-t border-line px-4 py-3 font-mono text-xs sm:px-5">
        <label htmlFor="terminal-command" className="shrink-0 text-accent">visitor@dilab:~$</label>
        <input
          id="terminal-command"
          value={command}
          onChange={(event) => setCommand(event.target.value)}
          className="min-w-0 flex-1 bg-transparent py-1 text-foreground outline-none placeholder:text-[#43534c]"
          placeholder="help"
          autoComplete="off"
          spellCheck={false}
          aria-label="Terminal command"
        />
        <button
          type="submit"
          className="shrink-0 border border-accent/40 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-accent transition hover:bg-accent hover:text-[#04100c]"
        >
          Run
        </button>
      </form>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const year = useMemo(() => new Date().getFullYear(), []);

  const navItems = [
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Research log", "#research"],
    ["Contact", "#contact"],
  ];

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[120] -translate-y-24 rounded bg-accent px-4 py-2 text-sm font-semibold text-[#04100c] transition-transform focus:translate-y-0">
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="group flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <span className="grid size-8 place-items-center border border-accent/50 bg-accent/[0.08] font-mono text-[10px] font-bold text-accent transition group-hover:bg-accent group-hover:text-[#04100c]">{profile.shortName}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-foreground">DILAB / Portfolio</span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {navItems.map(([label, href], index) => (
              <a key={href} href={href} className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition hover:text-accent">
                <span className="mr-2 text-[#42534c]">0{index + 1}</span>{label}
              </a>
            ))}
          </nav>

          <button type="button" className="grid size-10 place-items-center border border-line font-mono text-sm text-muted md:hidden" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? "×" : "≡"}
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-menu" className="border-t border-line bg-background px-5 py-4 md:hidden" aria-label="Mobile navigation">
            {navItems.map(([label, href], index) => (
              <a key={href} href={href} className="flex border-b border-line/60 py-4 font-mono text-xs uppercase tracking-[0.14em] text-muted last:border-0" onClick={() => setMenuOpen(false)}>
                <span className="mr-4 text-accent">0{index + 1}</span>{label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main">
        <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-line pt-24">
          <div className="hero-glow" aria-hidden="true" />
          <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20 lg:py-24">
            <div>
              <div className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50" />
                  <span className="relative size-2 rounded-full bg-accent" />
                </span>
                Application portfolio / 2026
              </div>
              <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-[#8ba198]">Hello, I am {profile.name}.</p>
              <h1 className="max-w-4xl text-balance text-[clamp(2.8rem,7vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-foreground">
                I build systems that <span className="text-accent">measure</span>, learn, and act.
              </h1>
              <div className="mt-6 text-lg sm:text-2xl"><Typewriter /></div>
              <p className="mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                A student engineer connecting software, electronics, and environmental observation to turn difficult questions into testable systems.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={profile.github} target="_blank" rel="noreferrer" className="lab-button lab-button-primary">
                  View GitHub <ExternalIcon />
                </a>
                <a href={profile.cv} download className="lab-button">
                  Download Academic CV <span className="font-mono text-[9px] opacity-60">PDF ↓</span>
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-line/80 pt-5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#667a71]">
                <span>Lithuania / EET</span><span>Available for research</span><span>MIT applicant</span>
              </div>
            </div>

            <aside className="relative min-h-[340px] overflow-hidden rounded-2xl border border-line bg-surface/70 sm:min-h-[460px]" aria-label="Systems engineering visualisation">
              <div className="absolute inset-x-0 top-0 flex h-11 items-center justify-between border-b border-line px-4 font-mono text-[9px] uppercase tracking-[0.17em] text-muted">
                <span>System topology / live</span><span className="text-accent">● nominal</span>
              </div>
              <div className="absolute inset-0 top-11 p-5 sm:p-8"><CircuitDiagram /></div>
              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 border border-line bg-background/80 backdrop-blur sm:bottom-7 sm:left-7 sm:right-7">
                {[['03', 'Domains'], ['02', 'Active builds'], ['∞', 'Questions']].map(([value, label]) => (
                  <div key={label} className="border-r border-line p-3 text-center last:border-0 sm:p-4">
                    <p className="font-mono text-lg text-accent sm:text-xl">{value}</p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">{label}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
          <a href="#skills" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted transition hover:text-accent lg:flex">Scroll to inspect <ArrowIcon down /></a>
        </section>

        <section id="skills" className="border-b border-line py-24 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <div>
                <SectionLabel index="01">Skills matrix</SectionLabel>
                <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">One toolkit. Three ways of thinking.</h2>
              </div>
              <p className="max-w-2xl text-base leading-7 text-muted lg:pt-10">I treat code, circuits, and field observations as parts of the same experimental loop: sense the system, model it, build an intervention, and measure again.</p>
            </div>

            <div className="mt-14 grid border-l border-t border-line md:grid-cols-3">
              {skills.map((group) => (
                <article key={group.title} className="lab-card group min-h-[320px] border-b border-r border-line p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-accent">{group.index}</span>
                    <span className="size-2 border border-accent/60 transition group-hover:bg-accent group-hover:shadow-[0_0_15px_#10b981]" />
                  </div>
                  <h3 className="mt-12 text-2xl font-semibold tracking-[-0.03em] text-foreground">{group.title}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-muted">{group.description}</p>
                  <ul className="mt-8 space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center justify-between border-b border-line/70 pb-2 font-mono text-[11px] text-[#a9bbb3]">
                        <span>{item}</span><span className="text-[#3d5148]">{"// active"}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="border-b border-line bg-[#090d0b] py-24 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <SectionLabel index="02">Featured projects</SectionLabel>
                <h2 className="max-w-3xl text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">Questions made physical.</h2>
              </div>
              <p className="max-w-sm font-mono text-[10px] uppercase leading-5 tracking-[0.15em] text-muted">Select a project to inspect the full academic case</p>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              {projects.map((project, index) => (
                <button key={project.id} type="button" className="project-card group relative min-h-[530px] overflow-hidden rounded-2xl border border-line bg-surface text-left transition duration-300 hover:-translate-y-1 hover:border-accent/50 focus-visible:border-accent sm:min-h-[570px]" onClick={() => setSelectedProject(project)} aria-label={`Open case study: ${project.title}`}>
                  <div className="absolute inset-x-0 top-0 h-[46%] border-b border-line bg-[#080e0c] p-3 opacity-80 transition duration-500 group-hover:opacity-100 sm:p-6">
                    <CircuitDiagram variant={index} />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                      <span className="text-accent">{project.number}</span><span className="text-muted">{project.status}</span>
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold tracking-[-0.035em] text-foreground sm:text-3xl">{project.title}</h3>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6e847a]">{project.category}</p>
                    <p className="mt-5 text-sm leading-6 text-muted sm:text-base sm:leading-7">{project.summary}</p>
                    <div className="mt-6 flex items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.slice(0, 3).map((tag) => <span key={tag} className="border border-line bg-background/60 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#9fb2aa]">{tag}</span>)}
                      </div>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-accent/40 text-accent transition group-hover:bg-accent group-hover:text-[#04100c]"><ArrowIcon /></span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="research" className="border-b border-line py-24 sm:py-28 lg:py-36">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <div>
              <SectionLabel index="03">Activity log</SectionLabel>
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">Research is a record of better questions.</h2>
              <p className="mt-6 max-w-lg text-base leading-7 text-muted">A chronological log of prototypes, measurements, and the decisions that followed.</p>
            </div>
            <ol className="relative ml-2 border-l border-line">
              {timeline.map((item) => (
                <li key={item.meta} className="timeline-entry group relative pb-12 pl-8 last:pb-0 sm:pl-12">
                  <span className="timeline-dot absolute -left-[6px] top-1 size-[11px] rounded-full border-2 border-background bg-[#365349] transition duration-300 group-hover:bg-accent group-hover:shadow-[0_0_20px_#10b981]" aria-hidden="true" />
                  <div className="flex flex-col gap-3 border-b border-line/70 pb-10 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">{item.date}</p>
                      <h3 className="mt-3 text-lg font-semibold text-foreground sm:text-xl">{item.title}</h3>
                      <p className="mt-3 max-w-xl text-sm leading-6 text-muted">{item.detail}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.15em] text-[#4c6158] sm:pt-1">{item.meta}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="bg-[#080b0a] py-24 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20">
              <div>
                <SectionLabel index="04">Contact / terminal</SectionLabel>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">Let’s test an idea together.</h2>
                <p className="mt-6 max-w-lg text-base leading-7 text-muted">For research opportunities, collaborative builds, or a conversation about the overlap between computation and the natural world.</p>
                <div className="mt-9 space-y-3 font-mono text-[11px]">
                  <a href={`mailto:${profile.email}`} className="contact-link"><span>Email</span><span>{profile.email}</span></a>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="contact-link"><span>GitHub</span><span>@danielilc ↗</span></a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-link"><span>LinkedIn</span><span>Connect ↗</span></a>
                </div>
              </div>
              <Terminal />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-[#060807] py-7">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#52645c] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} {profile.name} / Built with purpose</p>
          <p>HTML · Tailwind CSS · JavaScript · 0 tracking scripts</p>
        </div>
      </footer>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </>
  );
}
