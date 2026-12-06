import { useState } from "react";
import { SITES } from "../data/sites";
import { Link } from "../router";
import { Reveal, SecHead } from "../components/Common";
import { Bloom } from "../components/Bloom";

const EVENTS = [
  { x: 4, y: "1890s", t: "Moscow: flowers made of light", d: "Psychiatrist Pyotr Dorofeev notices faint luminescent phenomena around patients during emotional episodes. Instead of diagnosing hysteria, he opens a private clinic to study and shelter them.", c: "#8a97ff" },
  { x: 16, y: "1930s", t: "The clinic is closed", d: "Soviet authorities shut the clinic down. Dorofeev is arrested. What happened to him afterwards: nobody knows for sure. Then, for sixty years, nothing.", c: "#8a97ff" },
  { x: 38, y: "1985", t: "SACRAMENT is founded", d: "Reclusive billionaire Adam Thompson builds a university in the Maine wilderness after his seventeen-year-old daughter Lily blooms white lilies. Second generation, first on file.", c: "#c04a63" },
  { x: 43, y: "1987", t: "The first class enrolls", d: "The stated purpose: study the Bloom, give gifted youth a safe haven, integrate them into society. Mills Crossing learns to look the other way.", c: "#c04a63" },
  { x: 53, y: "1995", t: "Dorofeev Institute reopens", d: "Thompson funds the restoration of the Moscow building, half-empty through the nineties. It becomes a partner of SACRAMENT with its own administration and culture.", c: "#c04a63" },
  { x: 62, y: "2000", t: "New third-generation carriers taper off", d: "Spontaneous emergence of third-generation carriers fades at the turn of the millennium. Fourth generation becomes a theoretical question only.", c: "#b794ff" },
  { x: 70, y: "2005", t: "Resonance at SACRAMENT", d: "Damien Sinclair and Rose Bly fight and their gifts collide. Rose vanishes from perception and memory — 'the girl in red', seen only in glimpses and Polaroids. Era I closes.", c: "#ff8ad8" },
  { x: 75, y: "2006", t: "Counter-resonance", d: "A year later Nico Ferrari and Sinclair trigger a second collision that restores her. The case becomes the standard citation for why uncontrolled emotional clashes are dangerous.", c: "#ff8ad8" },
  { x: 85, y: "2010", t: "The clips go viral", d: "Smartphone videos of sudden blooming — on subways, in schools, in arguments — spread overnight. Cable news, tabloids and talk shows do the rest. The secret is over.", c: "#7de3ff" },
  { x: 94, y: "2012", t: "Blockers, BNBC, integration", d: "The first voluntary blockers enter trials and prescriptions. The BNBC drafts rules in pencil. Gifted people are in universities, hospitals, studios and offices. Society is deeply split.", c: "#7de3ff" },
];

const GENS = [
  { n: "1", label: "Before ~1950", from: 0, to: 44, text: "Rare, isolated cases. Flowers only, no abilities.", has: [1, 0, 0], c: "#8a97ff" },
  { n: "2", label: "~1950–1980", from: 44, to: 71, text: "Flowers plus subtle physical enhancement: reflexes, intuition, strength, agility.", has: [1, 1, 0], c: "#7de3ff" },
  { n: "3", label: "~1980–2000", from: 71, to: 89, text: "Flowers plus extrasensory and mental gifts: emotion perception, memory observation, persuasion, illusions. New carriers taper off at the millennium.", has: [1, 1, 1], c: "#ff8ad8" },
  { n: "4", label: "2000s +", from: 89, to: 100, text: "Rare and still largely theoretical in 2012. Only the children of two gifted parents; expected to blend or shift parental traits.", has: [1, 1, 1], c: "#ffd23f", dashed: true },
];

const CIRCLES = [
  { k: "I", t: "The medicated mainstream", d: "Gifted professionals and students taking blockers to keep careers, mortgages and peace with ordinary partners.", s: ["asklepios", "city"] },
  { k: "II", t: "The quiet underground", d: "Unregistered bloomers with herbalists, CBT groups and discreet networks, avoiding medical records altogether.", s: ["quiet", "tigerseye"] },
  { k: "III", t: "The well-connected", d: "Wealthy, politically placed carriers — persuasion and memory types, rumour has it — who buy off-record care and publicly back 'safety' laws.", s: ["seraphina", "bnbc"] },
  { k: "IV", t: "Skeptics & watchdogs", d: "Neighbourhood watches, conservative parent committees and anxious co-workers, quick to report suspected unmedicated blooming.", s: ["clearmind", "ashenvow"] },
];

const THEORIES = [
  { k: "Evolution", c: "#7be3a1", t: "The official theory", d: "An evolutionary leap: humanity developing a new form of empathic communication. A natural progression. Most scientists and the SACRAMENT administration support it." },
  { k: "Fallout", c: "#ffc857", t: "The ecological theory", d: "Nuclear tests and chemical exposure in the 1940s–50s made a rare trait common. Popular among conspiracy theorists, and with a few ex-chemists." },
  { k: "Witches", c: "#c9a8ff", t: "The mystical theory", d: "It always existed: 'witches', 'seers', 'shamans' throughout history. It is simply manifesting more often. Mother Root's theology builds on this." },
  { k: "Design", c: "#ff5d73", t: "The experiment theory", d: "Someone caused this on purpose. The first generation were the children of test subjects. The darkest of the four theories, and the one that sells best at night." },
];

export default function Setting() {
  const [ev, setEv] = useState(6);
  const [th, setTh] = useState(0);
  const e = EVENTS[ev];
  return (
    <div className="px-4 md:px-6">
      <section className="relative mx-auto max-w-[1400px] overflow-hidden pb-16 pt-14">
        <Bloom kind="marigold" color="#ffa63a" size={300} float className="absolute -right-8 top-0 opacity-50" />
        <div className="mono-label text-[#b794ff]">the setting</div>
        <h1 className="mt-4 font-fraunces text-[clamp(80px,19vw,280px)] font-black leading-[0.8] tracking-tighter">
          <span className="stroke-text text-[#b794ff]">20</span>12
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.3fr]">
          <p className="font-fraunces text-3xl font-light italic leading-tight text-white/90">The Bloom is no longer a secret.</p>
          <p className="text-lg leading-relaxed text-white/65">
            Western and international cities, smartphones, social media, 24-hour cable news. Viral clips, tabloid talk shows and leaks exposed the gifted to the world. Society is polarized between fear, medicalization, cults and civil rights. There is no registry, no bracelets, no ban — laws and suppressants are only now being drafted. The tone is grounded: psychological realism, social drama, moral ambiguity. Every gift has a toll.
          </p>
        </div>
      </section>

      {/* timeline */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="01 · eras & events" title="A hundred and twenty years of" em="quiet light.">Click an event. The band under the line shows which era you are in.</SecHead>
        <div className="noscroll overflow-x-auto pb-4">
          <div className="relative h-[200px] min-w-[960px]">
            <div className="absolute inset-x-0 top-[96px] h-[3px] rounded bg-white/15" />
            {[
              [0, 66, "before the eras", "#8a97ff"],
              [66, 80, "ERA I · 2005 · hidden", "#ff8ad8"],
              [80, 98, "ERA II · the rift", "#7de3ff"],
              [98, 100, "III", "#ffffff"],
            ].map(([a, b, l, c], i) => (
              <div key={i} className="absolute top-[116px] h-8 overflow-hidden whitespace-nowrap rounded-md border px-2 py-1.5 font-mono2 text-[9px] uppercase tracking-widest" style={{ left: `${a}%`, width: `${(b as number) - (a as number)}%`, borderColor: (c as string) + "55", color: c as string, background: (c as string) + "12" }}>{l}</div>
            ))}
            {EVENTS.map((x, i) => (
              <button key={i} onClick={() => setEv(i)} className="absolute top-0 -translate-x-1/2 text-center" style={{ left: `${x.x}%` }}>
                <div className={`font-fraunces text-xl transition ${i === ev ? "text-white" : "text-white/45"}`}>{x.y}</div>
                <div className="mx-auto mt-2 h-[52px] w-px" style={{ background: i === ev ? x.c : "#ffffff30" }} />
                <div className="mx-auto h-4 w-4 rounded-full border-2 transition" style={{ borderColor: x.c, background: i === ev ? x.c : "#0b0716", boxShadow: i === ev ? `0 0 0 6px ${x.c}33, 0 0 24px ${x.c}` : "none" }} />
              </button>
            ))}
          </div>
        </div>
        <div key={ev} className="pop mt-6 grid gap-6 rounded-3xl border p-8 md:grid-cols-[220px_1fr]" style={{ borderColor: e.c + "55", background: `linear-gradient(120deg, ${e.c}1c, transparent 60%)` }}>
          <div className="font-fraunces text-7xl font-black italic leading-none" style={{ color: e.c }}>{e.y}</div>
          <div>
            <h3 className="font-fraunces text-3xl">{e.t}</h3>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/70">{e.d}</p>
          </div>
        </div>
      </section>

      {/* generations */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="02 · generations" title="Four cycles," em="counted by birth year." />
        <div className="rounded-3xl border border-white/10 bg-[#0e0919] p-6 md:p-10">
          <div className="mono-label mb-6 grid grid-cols-[1fr_auto] text-[10px] text-white/40"><span>1900 ——— 1950 ——— 1980 ——— 2000 — 2012</span><span className="hidden gap-8 pr-2 md:flex"><span>flower</span><span>body</span><span>mind</span></span></div>
          <div className="space-y-5">
            {GENS.map((g) => (
              <Reveal key={g.n} className="grid items-center gap-4 md:grid-cols-[1fr_auto]">
                <div>
                  <div className="relative h-14 rounded-xl bg-white/[0.04]">
                    <div className="absolute inset-y-0 flex items-center rounded-xl px-4" style={{ left: `${g.from}%`, width: `${g.to - g.from}%`, background: g.c + "26", border: `1px ${g.dashed ? "dashed" : "solid"} ${g.c}`, minWidth: 120 }}>
                      <span className="font-fraunces text-3xl font-black italic" style={{ color: g.c }}>{g.n}</span>
                      <span className="mono-label ml-3 whitespace-nowrap text-[10px] text-white/70">{g.label}</span>
                    </div>
                  </div>
                  <p className="mt-2 max-w-3xl text-sm text-white/55">{g.text}</p>
                </div>
                <div className="hidden gap-8 pr-4 md:flex">
                  {g.has.map((h, i) => (
                    <span key={i} className="grid h-4 w-4 place-items-center rounded-full border" style={{ borderColor: g.c, background: h ? g.c : "transparent", boxShadow: h ? `0 0 14px ${g.c}` : "none" }} />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* circles */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="03 · the street" title="Four kinds of" em="neighbour." />
        <div className="grid gap-4 md:grid-cols-12">
          {CIRCLES.map((c, i) => (
            <Reveal key={c.k} delay={i * 80} className={`relative overflow-hidden rounded-3xl border border-white/10 p-8 ${i === 0 ? "md:col-span-7" : i === 1 ? "md:col-span-5" : i === 2 ? "md:col-span-5" : "md:col-span-7"}`} style={{ background: `linear-gradient(${135 + i * 40}deg, rgba(183,148,255,.1), transparent 65%)` }}>
              <div className="absolute -right-3 -top-8 font-fraunces text-[150px] font-black italic leading-none text-white/[0.05]">{c.k}</div>
              <h3 className="relative font-fraunces text-3xl">{c.t}</h3>
              <p className="relative mt-3 max-w-lg text-white/65">{c.d}</p>
              <div className="relative mt-5 flex gap-2">
                {c.s.map((id) => {
                  const s = SITES.find((x) => x.id === id)!;
                  return <Link key={id} to={`/s/${id}`} className="mono-label rounded-full border px-3 py-1 text-[10px] no-underline" style={{ borderColor: s.color + "66", color: s.color }}>{s.glyph} {s.name}</Link>;
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* schools */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="04 · school & campus" title="No segregation," em="a protocol." >Mainstream schools accept gifted teens. Blooming can happen at any age, under any stress, so teachers and counselors learn four steps.</SecHead>
        <div className="relative grid gap-4 md:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-[38px] hidden h-px bg-gradient-to-r from-transparent via-[#7de3ff] to-transparent md:block" />
          {[
            ["1", "De-escalate the room", "Lower voices, clear the angle, give the student distance."],
            ["2", "Move to a quiet office", "A counselor's room, door open, one adult."],
            ["3", "No filming", "Peer phones go away. A clip is a second injury."],
            ["4", "Notify parents", "Without forcing medical intervention."],
          ].map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 100} className="relative rounded-2xl border border-white/10 bg-[#0e0919] p-6">
              <div className="relative z-10 mb-4 grid h-10 w-10 place-items-center rounded-full border border-[#7de3ff] bg-[#0b0716] font-fraunces text-xl font-bold text-[#7de3ff] shadow-[0_0_18px_#7de3ff55]">{n}</div>
              <h4 className="font-fraunces text-xl">{t}</h4>
              <p className="mt-2 text-sm text-white/55">{d}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-white/50">Universities run Bloom Studies electives, neuro-ethics seminars and support offices alongside ordinary degrees. SACRAMENT (Maine) and the Dorofeev Institute (Moscow) remain prestigious hubs for deep research — no longer the only places a gifted young person can study.</p>
      </section>

      {/* law */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="05 · work & law" title="No law, so" em="every contract is one." />
        <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-3xl border border-[#7be3a1]/30 bg-[#7be3a1]/[0.06] p-8">
            <div className="mono-label text-[#7be3a1]">quietly recruit</div>
            <h3 className="mt-2 font-fraunces text-2xl">Hospitality, sales, PR, entertainment</h3>
            <p className="mt-3 text-white/60">Charm is a feature. Gifted staff are hired to lift the customer's mood. Advocates call a gift amplified talent; rivals call it unfair competition.</p>
          </div>
          <div className="grid place-items-center">
            <div className="relative h-24 w-24 md:h-full md:w-px md:bg-white/20">
              <div className="mono-label absolute left-1/2 top-1/2 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-[#0b0716] py-2 text-center text-[9px] text-white/70">no statute</div>
            </div>
          </div>
          <div className="rounded-3xl border border-[#ff5d73]/30 bg-[#ff5d73]/[0.06] p-8">
            <div className="mono-label text-[#ff5d73]">quietly reject</div>
            <h3 className="mt-2 font-fraunces text-2xl">Conservative offices</h3>
            <p className="mt-3 text-white/60">“Cultural fit”, “overqualified”, or an informal demand for blockers on duty — worded carefully, to dodge Hyacinth League lawsuits.</p>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-sm text-white/50">The third generation (born 1980–2000) is too large a share of young professionals for economies to ban it. Lawyers meanwhile insert anti-Bloom clauses into business agreements, NDAs and prenups, because persuasion and memory gifts complicate informed consent.</p>
      </section>

      {/* theories */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="06 · origin" title="Nobody knows" em="why." >Four theories compete. The archive takes no side.</SecHead>
        <div className="flex min-h-[420px] flex-col gap-3 md:flex-row">
          {THEORIES.map((t, i) => {
            const on = th === i;
            return (
              <button key={t.k} onClick={() => setTh(i)} className="relative overflow-hidden rounded-3xl border text-left transition-all duration-700" style={{ flex: on ? 4 : 1, borderColor: on ? t.c : "#ffffff1f", background: on ? `linear-gradient(160deg, ${t.c}30, #0e0919 70%)` : "#0e0919" }}>
                <div className="flex h-full flex-col justify-between p-6">
                  <div className="font-fraunces text-5xl font-black italic md:[writing-mode:vertical-rl] md:rotate-180" style={{ color: t.c, opacity: on ? 1 : 0.55 }}>{t.k}</div>
                  <div className={`transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0 md:hidden"}`}>
                    <div className="mono-label text-[10px]" style={{ color: t.c }}>{t.t}</div>
                    <p className="mt-2 max-w-md text-lg leading-snug text-white/80">{t.d}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* index */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="07 · who's who" title="Agencies, institutes" em="and movements." />
        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-5">
          {[
            ["Government & law", ["bnbc", "city", "hyacinth"]],
            ["Science & care", ["asklepios", "openroot", "sacrament"]],
            ["Faith & spirit", ["motherroot", "ashenvow", "seraphina", "tigerseye"]],
            ["Media & pop", ["clearmind", "media", "petals"]],
            ["Town & shadows", ["mills", "quiet"]],
          ].map(([h, ids]) => (
            <div key={h as string} className="bg-[#0e0919] p-6">
              <div className="mono-label mb-5 text-[10px] text-[#b794ff]">{h as string}</div>
              {(ids as string[]).map((id) => {
                const s = SITES.find((x) => x.id === id)!;
                return (
                  <Link key={id} to={`/s/${id}`} className="group mb-5 block no-underline">
                    <div className="flex items-center gap-2 font-fraunces text-xl text-white transition group-hover:translate-x-1"><span style={{ color: s.color }}>{s.glyph}</span>{s.name}</div>
                    <div className="mt-1 text-xs text-white/45">{s.kind}</div>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
