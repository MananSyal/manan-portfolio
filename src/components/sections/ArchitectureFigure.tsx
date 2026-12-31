/**
 * Custom technical figure for the hero: a simplified retrieval-augmented generation (RAG)
 * pipeline, one of the areas Manan works in. Conceptual diagram only; it depicts no specific project.
 * All motion is CSS and is disabled under prefers-reduced-motion.
 */

type N = { id: string; label: string; sub?: string; x: number; y: number; d: number; accent?: boolean };

const W = 150, H = 46;
const L = 30, R = 240;
const row = (i: number) => 52 + i * 86;

const nodes: N[] = [
  { id: "docs", label: "Documents", sub: "source", x: L, y: row(0), d: -1 },
  { id: "chunks", label: "Chunks", sub: "split", x: L, y: row(1), d: -1 },
  { id: "index", label: "Vector index", sub: "store", x: L, y: row(2), d: 4 },
  { id: "q", label: "Question", sub: "input", x: R, y: row(0), d: 0 },
  { id: "emb", label: "Embedding", sub: "encode", x: R, y: row(1), d: 1.5 },
  { id: "ret", label: "Retriever", sub: "top-k", x: R, y: row(2), d: 3 },
  { id: "llm", label: "LLM", sub: "generate", x: R, y: row(3), d: 5, accent: true },
  { id: "ans", label: "Answer", sub: "output", x: R, y: row(4), d: 6.5 },
];

const mid = (n: N) => ({ cx: n.x + W / 2, cy: n.y + H / 2 });
const down = (a: N, b: N) => `M${mid(a).cx} ${a.y + H} V${b.y}`;
const by = (id: string) => nodes.find((n) => n.id === id)!;

const edges = [
  down(by("docs"), by("chunks")),
  down(by("chunks"), by("index")),
  down(by("q"), by("emb")),
  down(by("emb"), by("ret")),
  down(by("ret"), by("llm")),
  down(by("llm"), by("ans")),
  `M${L + W} ${row(2) + H / 2} H${R}`,
];

export function ArchitectureFigure() {
  return (
    <figure className="w-full">
      <svg viewBox="0 0 420 520" role="img" aria-labelledby="fig-title fig-desc" className="h-auto w-full overflow-visible">
        <title id="fig-title">Retrieval-augmented generation pipeline</title>
        <desc id="fig-desc">
          Two lanes. Ingest: documents are split into chunks and stored in a vector index. Query: a question is embedded, the retriever searches the index, and an LLM generates the answer.
        </desc>

        {/* lane labels */}
        <text x={L} y="22" className="fill-muted" style={{ font: "500 11px var(--font-geist-mono)", letterSpacing: "0.14em" }}>INGEST</text>
        <text x={R} y="22" className="fill-muted" style={{ font: "500 11px var(--font-geist-mono)", letterSpacing: "0.14em" }}>QUERY</text>
        <line x1={L} y1="30" x2={L + W} y2="30" stroke="var(--line)" />
        <line x1={R} y1="30" x2={R + W} y2="30" stroke="var(--line)" />

        {/* edges */}
        {edges.map((d, i) => (
          <g key={i} fill="none">
            <path d={d} stroke="var(--line-strong)" strokeWidth="1" />
            <path d={d} stroke="var(--accent)" strokeWidth="1.25" strokeDasharray="3 7" className="fig-flow" opacity="0.85" />
          </g>
        ))}
        <text x={L + W + 8} y={row(2) + H / 2 - 7} className="fill-muted" style={{ font: "500 10.5px var(--font-geist-mono)" }}>search</text>

        {/* nodes */}
        {nodes.map((n) => (
          <g key={n.id}>
            <rect x={n.x} y={n.y} width={W} height={H} rx="10" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" className="fig-node" style={{ ["--d" as string]: `${n.d}s` }} />
            {n.accent && <rect x={n.x} y={n.y} width="3" height={H} rx="1.5" fill="var(--accent)" />}
            <text x={n.x + 16} y={n.y + 20} fill="var(--fg)" style={{ font: "500 14px var(--font-geist)" }}>{n.label}</text>
            <text x={n.x + 16} y={n.y + 36} className="fill-muted" style={{ font: "400 10.5px var(--font-geist-mono)", letterSpacing: "0.06em" }}>{n.sub}</text>
          </g>
        ))}

        {/* corner registration marks */}
        {[[6, 6], [414, 6], [6, 514], [414, 514]].map(([x, y], i) => (
          <path key={i} d={`M${x - 5} ${y} H${x + 5} M${x} ${y - 5} V${y + 5}`} stroke="var(--line-strong)" />
        ))}
      </svg>
      <figcaption className="t-meta mt-3 flex items-center justify-between gap-4">
        <span>FIG. 01</span>
        <span className="text-right">Retrieval-augmented generation, simplified</span>
      </figcaption>
    </figure>
  );
}
