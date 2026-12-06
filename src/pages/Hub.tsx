import { useState } from "react";
import { SITES, EDGES, EDGE_STYLE, siteById } from "../data/sites";
import { PEOPLE } from "../data/people";
import { FLOWERS } from "../data/flowers";
import { Link } from "../router";
import { Bloom } from "../components/Bloom";
import { CountUp, Reveal, SecHead } from "../components/Common";

const LENSES: [string, string][] = [
  ["medical", "Medicine & therapy"],
  ["legal", "Law & rights"],
  ["media", "Media & pop"],
  ["spiritual", "Faith & cults"],
  ["underground", "The quiet network"],
  ["academic", "Research & campus"],
  ["civic", "Town & state"],
];

const TICKER = [
  "ASKLEPIOS · blockers enter voluntary trials",
  "CLEAR MIND · 'Is your coworker choosing to be nice?'",
  "HYACINTH LEAGUE · files against workplace dismissals",
  "ASHEN VOW · pickets outside Open Root, again",
  "PETALS & CURLS · is your boss a Laurel?",
  "BNBC · draft occupational rule opens for public comment",
  "MILLS CROSSING · students welcome; please do not stare at the sky",
  "POLLEN-FREE™ shampoo · 3× the price",
];

function MapSection() {
  const [lens, setLens] = useState<string | null>(null);
  const [sel, setSel] = useState("openroot");
  const [hov, setHov] = useState<string | null>(null);
  const act = hov ?? sel;
  const s = siteById(act)!;
  const rel = EDGES.filter((e) => e.a === act || e.b === act);
  const pos = (id: string) => siteById(id)!.pos;

  return (
    <section className="relative px-4 py-24 md:px-6">
      <div className="mx-auto max-w-[1400px]">
        <SecHead eyebrow="01 · the rift map" title="Who stands" em="where.">
          Fifteen captured sites, placed by what they want done about the Bloom. Hover a node to see its allies, enemies and paymasters. Click to preview; open to step inside.
        </SecHead>
        <div className="mb-5 flex flex-wrap gap-2">
          <button onClick={() => setLens(null)} className={`mono-label rounded-full border px-3 py-1.5 text-[10px] transition ${lens === null ? "border-white bg-white text-black" : "border-white/20 text-white/60 hover:border-white/50"}`}>
            all lenses
          </button>
          {LENSES.map(([k, l]) => (
            <button key={k} onClick={() => setLens(lens === k ? null : k)} className={`mono-label rounded-full border px-3 py-1.5 text-[10px] transition ${lens === k ? "border-[#b794ff] bg-[#b794ff] text-black" : "border-white/20 text-white/60 hover:border-white/50"}`}>
              {l}
            </button>
          ))}
        </div>
        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          <div className="noscroll overflow-x-auto rounded-3xl border border-white/10 bg-[#0e0919]">
            <div className="relative h-[680px] min-w-[900px]">
              <div className="pointer-events-none absolute inset-0 pat-grid opacity-60" />
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-white/10" />
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/10" />
              <div className="mono-label pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[9px] text-white/35 [writing-mode:vertical-rl] rotate-180">fear · contain · medicalize</div>
              <div className="mono-label pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[9px] text-white/35 [writing-mode:vertical-rl]">accept · integrate · live free</div>
              <div className="mono-label pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 text-[9px] text-white/35">institutional</div>
              <div className="mono-label pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-[9px] text-white/35">fringe · underground</div>
              <div className="pointer-events-none absolute left-[22%] top-[34%] font-fraunces text-8xl font-black italic text-white/[0.025]">panic</div>
              <div className="pointer-events-none absolute right-[10%] bottom-[8%] font-fraunces text-8xl font-black italic text-white/[0.025]">refuge</div>
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {EDGES.map((e, i) => {
                  const [x1, y1] = pos(e.a);
                  const [x2, y2] = pos(e.b);
                  const mx = (x1 + x2) / 2 + (y2 - y1) * 0.12;
                  const my = (y1 + y2) / 2 - (x2 - x1) * 0.12;
                  const on = e.a === act || e.b === act;
                  const st = EDGE_STYLE[e.type];
                  return <path key={i} d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none" stroke={st.color} strokeWidth={on ? 2.2 : 1} strokeDasharray={st.dash} vectorEffect="non-scaling-stroke" opacity={on ? 0.95 : 0.14} style={{ transition: "opacity .25s" }} />;
                })}
              </svg>
              {(hov ? rel : []).map((e, i) => {
                const [x1, y1] = pos(e.a);
                const [x2, y2] = pos(e.b);
                return (
                  <span key={i} className="mono-label pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded bg-[#0e0919]/90 px-1.5 py-0.5 text-[9px]" style={{ left: `${(x1 + x2) / 2 + (y2 - y1) * 0.06}%`, top: `${(y1 + y2) / 2 - (x2 - x1) * 0.06}%`, color: EDGE_STYLE[e.type].color }}>
                    {e.label}
                  </span>
                );
              })}
              {SITES.map((n) => {
                const dim = lens && !n.lens.includes(lens);
                const on = n.id === act;
                return (
                  <button key={n.id} onMouseEnter={() => setHov(n.id)} onMouseLeave={() => setHov(null)} onFocus={() => setHov(n.id)} onBlur={() => setHov(null)} onClick={() => setSel(n.id)} className="absolute z-10 -translate-x-1/2 -translate-y-1/2 text-center transition" style={{ left: `${n.pos[0]}%`, top: `${n.pos[1]}%`, opacity: dim ? 0.2 : 1 }}>
                    <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border text-xl backdrop-blur transition-transform" style={{ borderColor: n.color, color: n.color, background: n.color + "1f", transform: on ? "scale(1.25)" : "scale(1)", boxShadow: on ? `0 0 0 7px ${n.color}22, 0 0 34px ${n.color}77` : `0 0 18px ${n.color}22` }}>
                      {n.glyph}
                    </span>
                    <span className="mt-1.5 block whitespace-nowrap text-[11px] font-medium text-white/80">{n.name.replace("Church of the ", "").replace("Order of the ", "").replace(" Coalition", "").replace(" University", "")}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-5 border-t border-white/10 px-5 py-3">
              {Object.entries(EDGE_STYLE).map(([k, v]) => (
                <span key={k} className="mono-label flex items-center gap-2 text-[9px] text-white/50">
                  <svg width="26" height="6"><line x1="0" y1="3" x2="26" y2="3" stroke={v.color} strokeWidth="2" strokeDasharray={v.dash} /></svg>
                  {v.name}
                </span>
              ))}
            </div>
          </div>

          <aside className="self-start overflow-hidden rounded-3xl border border-white/12 bg-[#120c22] lg:sticky lg:top-20">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
              <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="mono-label ml-2 truncate text-[9px] text-white/45">{s.url}</span>
            </div>
            <div key={s.id} className="pop p-6" style={{ background: `radial-gradient(120% 80% at 100% 0%, ${s.color}33, transparent 60%)` }}>
              <div className="flex items-start justify-between">
                <div className="mono-label text-[10px]" style={{ color: s.color }}>capture №{String(s.no).padStart(2, "0")}</div>
                <div className="text-5xl leading-none" style={{ color: s.color }}>{s.glyph}</div>
              </div>
              <h3 className="mt-2 font-fraunces text-3xl font-medium leading-tight">{s.name}</h3>
              <div className="mt-1 text-sm text-white/55">{s.kind}</div>
              <p className="mt-4 text-[15px] leading-relaxed text-white/80">{s.blurb}</p>
              <div className="mt-5 space-y-2">
                {rel.map((e, i) => {
                  const o = siteById(e.a === act ? e.b : e.a)!;
                  return (
                    <button key={i} onClick={() => setSel(o.id)} className="flex w-full items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2 text-left text-xs text-white/75 hover:bg-white/10">
                      <span className="h-2 w-2 rounded-full" style={{ background: EDGE_STYLE[e.type].color }} />
                      <b className="font-semibold text-white">{o.name}</b>
                      <span className="ml-auto text-white/45">{e.label}</span>
                    </button>
                  );
                })}
              </div>
              <Link to={`/s/${s.id}`} className="mt-6 flex items-center justify-between rounded-full px-5 py-3 text-sm font-semibold no-underline transition hover:brightness-110" style={{ background: s.color, color: "#0b0716" }}>
                Open capture <span>→</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default function Hub() {
  return (
    <div>
      {/* hero */}
      <section className="relative overflow-hidden px-4 pb-24 pt-14 md:px-6 md:pt-20">
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(900px 500px at 15% 0%, #3b1f7a66, transparent 60%), radial-gradient(700px 500px at 95% 30%, #7a1f6a40, transparent 60%)" }} />
        <div className="pointer-events-none absolute inset-0 pat-dots opacity-40" />
        <Bloom kind="lily" color="#d9c4ff" size={380} float className="absolute -right-10 top-4 opacity-80" />
        <Bloom kind="poppy" color="#ff7ac8" size={200} float className="absolute right-[30%] top-[4%] opacity-40" style={{ animationDelay: "-3s" }} />
        <Bloom kind="iris" color="#7de3ff" size={150} float className="absolute left-[38%] top-[2%] opacity-30" style={{ animationDelay: "-6s" }} />
        <div className="relative mx-auto max-w-[1400px]">
          <div className="mono-label flex items-center gap-3 text-[#b794ff]">
            <span className="h-px w-10 bg-[#b794ff]/60" /> a citizen's guide to the rift era · est. 2012
          </div>
          <h1 className="mt-6 select-none font-fraunces leading-[0.82] tracking-tighter">
            <span className="block pl-2 font-light italic text-white/70 text-[clamp(28px,4vw,56px)]">the</span>
            <span className="block text-[clamp(96px,22vw,340px)] font-black uppercase" style={{ background: "linear-gradient(180deg,#fff 0%,#d9c4ff 45%,#8b5cf6 100%)", WebkitBackgroundClip: "text", color: "transparent" }}>Bloom</span>
            <span className="-mt-[0.18em] block text-right text-[clamp(60px,13vw,200px)] font-light italic stroke-text text-[#ff8ad8]">Files</span>
          </h1>
          <div className="mt-10 grid gap-10 md:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="max-w-xl text-lg leading-relaxed text-white/75">
                Some people bloom glowing flowers when they feel too much. The world found out in the Rift. What you are holding is the era's web, kept site by site: the clinic, the church, the terminal, the tabloid, the movement, the town — each built by its own organization, in its own house style, ads and all.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#map" onClick={(e) => { e.preventDefault(); document.getElementById("map")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black no-underline transition hover:scale-105">Enter the map ↓</a>
                <Link to="/setting" className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white no-underline transition hover:border-white">Read the setting</Link>
                <Link to="/bloom" className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white no-underline transition hover:border-white">How the Bloom works</Link>
              </div>
            </div>
            <div>
              <div className="mono-label mb-3 text-[10px] text-white/45">where in time are we</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  ["I", "2005", "Maine · hidden", "past"],
                  ["II", "2010–12", "The Rift · public", "now"],
                  ["III", "?", "sealed", "locked"],
                ].map(([n, y, l, st]) => (
                  <div key={n} className={`relative rounded-2xl border p-4 ${st === "now" ? "border-[#b794ff] bg-[#b794ff]/12 shadow-[0_0_40px_#b794ff33]" : st === "locked" ? "border-dashed border-white/20 text-white/40" : "border-white/12 text-white/60"}`}>
                    <div className="font-fraunces text-3xl font-black italic">{n}</div>
                    <div className="mono-label mt-1 text-[10px]">{y}</div>
                    <div className="mt-1 text-xs opacity-70">{l}</div>
                    {st === "now" ? <span className="mono-label absolute right-3 top-3 text-[8px] text-[#b794ff]">you are here</span> : null}
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-[13px] leading-relaxed text-white/60">
                <b className="text-white/85">How to read this archive.</b> The violet frame is the archive. Every capture inside keeps the house style of whoever built it. Comments live only on the captured sites — in the voice of that place.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ticker */}
      <div className="overflow-hidden border-y border-white/10 bg-white/[0.03] py-3">
        <div className="flex w-max gap-12 whitespace-nowrap" style={{ animation: "marquee 60s linear infinite" }}>
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="mono-label flex items-center gap-12 text-[11px] text-white/55">
              {t} <span className="text-[#b794ff]">✿</span>
            </span>
          ))}
        </div>
      </div>

      <div id="map" />
      <MapSection />

      {/* numbers */}
      <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-b from-[#120a24] to-[#0b0716] px-4 py-24 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <SecHead eyebrow="02 · by the numbers" title="What is" em="known." >As far as anyone in the archive can tell.</SecHead>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-5">
            {[
              [SITES.length, "captured sites", "each in its own house style"],
              [PEOPLE.length, "people on file", "portraits pending"],
              [FLOWERS.length, "flowers on file", "meanings, misreadings"],
              [0, "tests that find a dormant carrier", "no scan, no radar, no gene"],
              [1, "formula that actually blocks the Bloom", "everything else only helps you sleep"],
            ].map(([n, a, b], i) => (
              <Reveal key={i} delay={i * 80} className="bg-[#0e0919] p-6">
                <div className="font-fraunces text-7xl font-light leading-none text-[#d9c4ff] md:text-8xl"><CountUp to={n as number} /></div>
                <div className="mt-4 text-sm font-semibold">{a}</div>
                <div className="mt-1 text-xs text-white/45">{b}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* directory */}
      <section className="px-4 py-24 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <SecHead eyebrow="03 · the capture reel" title="Every site," em="in order." />
          <div className="border-t border-white/12">
            {SITES.map((s) => (
              <Link key={s.id} to={`/s/${s.id}`} className="group relative grid grid-cols-[48px_1fr_auto] items-center gap-4 border-b border-white/12 px-2 py-5 no-underline transition-all duration-300 hover:px-6 md:grid-cols-[80px_1.2fr_1fr_auto]" style={{ ["--c" as string]: s.color }}>
                <span className="absolute inset-0 -z-0 origin-left scale-x-0 opacity-15 transition-transform duration-500 group-hover:scale-x-100" style={{ background: s.color }} />
                <span className="mono-label relative text-[10px] text-white/40">№{String(s.no).padStart(2, "0")}</span>
                <span className="relative font-fraunces text-2xl font-light text-white transition group-hover:italic md:text-4xl">{s.name}</span>
                <span className="relative hidden text-sm text-white/50 md:block">{s.blurb}</span>
                <span className="relative text-3xl transition group-hover:scale-125" style={{ color: s.color }}>{s.glyph}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* wire teaser */}
      <section className="px-4 pb-24 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <SecHead eyebrow="04 · from the wire" title="Three ways to" em="say it." />
          <div className="grid gap-5 md:grid-cols-3">
            <Reveal className="rounded-2xl bg-[#ece4d4] p-6 text-[#1d1a14]">
              <div className="font-playfair text-xs font-bold uppercase tracking-[0.3em]">The Metropolitan Ledger</div>
              <h3 className="mt-3 font-playfair text-2xl font-extrabold leading-tight">Blockers enter voluntary trials, clinicians call it a quiet breakthrough</h3>
              <p className="mt-3 font-source text-sm leading-relaxed">A Basel formulation that dampens limbic over-reaction is now prescribed on a strictly voluntary basis…</p>
            </Reveal>
            <Reveal delay={100} className="rounded-2xl bg-[#ef5fa7] p-6 text-[#12001a]">
              <div className="font-anton text-sm uppercase tracking-widest">bloomwatch.tv</div>
              <h3 className="mt-3 font-anton text-4xl uppercase leading-[0.95]">He bloomed at the meeting. Then she said yes. COINCIDENCE?</h3>
              <div className="mt-3 inline-block bg-black px-2 py-1 font-anton text-xs uppercase text-[#ef5fa7]">4.2M views</div>
            </Reveal>
            <Reveal delay={200} className="rounded-2xl border border-[#86e07a]/40 bg-[#020a04] p-6 font-mono2 text-[#86e07a]">
              <div className="text-xs opacity-60">&gt; thread #4411 · night rides</div>
              <h3 className="mt-3 text-lg font-bold leading-snug">anyone driving north thurs? two seats. no questions. bring tea.</h3>
              <p className="mt-3 text-xs opacity-70">reply 1: me. reply 2: also me. reply 3: don't post times in the open.</p>
            </Reveal>
          </div>
          <div className="mt-8"><Link to="/wire" className="mono-label text-[11px] text-[#b794ff]">open the full wire →</Link></div>
        </div>
      </section>
    </div>
  );
}
