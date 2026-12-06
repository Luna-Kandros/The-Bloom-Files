import { useState } from "react";
import { Bloom } from "../components/Bloom";
import { Reveal, SecHead } from "../components/Common";
import { Link } from "../router";

const SPEC: [string, string][] = [
  ["Appearance", "Softly luminescent, semi-transparent. No physical shell."],
  ["Behaviour", "Emerges from the skin or around the body, floats briefly, fades."],
  ["Sensation", "Mild tingling and warmth for the carrier."],
  ["Visibility", "Seen by everyone in the room — carrier or not."],
  ["Tangibility", "Cannot be touched. Like light."],
  ["Duration", "Seconds to minutes."],
  ["Residue", "None. No pollen, no petals, nothing to sweep."],
];

const LAWS = [
  ["I", "Flower & repetition", "The flower is read from the carrier's core personality, through the Victorian language of flowers. Flowers are not unique: they repeat between people like temperament or blood type. The type never changes in a lifetime — only its intensity and frequency."],
  ["II", "How a gift forms", "The flower gives only a thematic soil — a general direction. The actual mechanics of the gift grow from life, trauma, psyche and habit. Two people with the same flower almost never share a gift, and nobody can read a gift from a flower."],
  ["III", "Separating similar gifts", "Even when two flowers share a theme — memory, emotion, protection — their gifts must differ in mechanics: the instrument, the trigger, the focus, or the price. No clones under different names."],
];

const TOLLS = [
  { k: "Emotion perception", e: 55, s: 80, d: "The room's feelings arrive uninvited. Crowds are loud in a way ears can't explain. Carriers hide in stairwells and bathrooms." },
  { k: "Memory observation", e: 70, s: 65, d: "Migraine, disorientation, the other person's afternoon stuck behind your eyes for days." },
  { k: "Persuasion", e: 60, s: 75, d: "A tremor, a hollow guilt, and the permanent question of whether anyone ever agreed on their own." },
  { k: "Illusions", e: 85, s: 45, d: "Fever, strained eyes, the sleep of someone who has run a long way without moving." },
];

export default function BloomPage() {
  const [v, setV] = useState(55);
  const [hl, setHl] = useState(-1);
  const [tl, setTl] = useState(0);
  const [lit, setLit] = useState<number[]>([]);
  const [res, setRes] = useState(30);
  const [path, setPath] = useState(0);
  const strike = () => setLit(Array.from({ length: 6 }, () => Math.floor(Math.random() * 84)));
  const col = `hsl(${280 - v * 0.9} 90% ${70 - v * 0.1}%)`;
  const t = TOLLS[tl];
  const collide = res > 82;
  return (
    <div className="px-4 md:px-6">
      <section className="relative mx-auto max-w-[1400px] pb-16 pt-14">
        <div className="mono-label text-[#b794ff]">the bloom</div>
        <h1 className="mt-4 font-fraunces text-[clamp(56px,10vw,150px)] font-light leading-[0.9] tracking-tight">When someone feels <em className="font-bold text-[#ff8ad8]">too much</em>, the room can see it.</h1>
      </section>

      {/* anatomy */}
      <section className="mx-auto max-w-[1400px] py-10">
        <div className="relative grid items-center gap-8 rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_50%_50%,#2a1457,#0b0716_70%)] p-6 md:grid-cols-[1fr_minmax(320px,460px)_1fr] md:p-12">
          <div className="space-y-3">
            {SPEC.slice(0, 4).map(([k, d], i) => (
              <div key={k} onMouseEnter={() => setHl(i)} onMouseLeave={() => setHl(-1)} className={`rounded-2xl border p-4 transition ${hl === i ? "border-[#ff8ad8] bg-[#ff8ad8]/10" : "border-white/10"}`}>
                <div className="mono-label text-[10px] text-[#ff8ad8]">0{i + 1} · {k}</div>
                <div className="mt-1 text-sm text-white/75">{d}</div>
              </div>
            ))}
          </div>
          <div className="relative grid place-items-center">
            <div className="absolute inset-0 rounded-full blur-3xl" style={{ background: col, opacity: 0.12 + v / 400 }} />
            <Bloom kind="lily" color={col} size={Math.round(260 + v * 1.8)} strength={0.5 + v / 100} float />
            <div className="mt-4 w-full max-w-xs text-center">
              <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} className="w-full" style={{ color: col }} />
              <div className="mono-label text-[10px] text-white/50">intensity of emotion · {v < 25 ? "calm" : v < 60 ? "stirred" : v < 85 ? "overflowing" : "uncontainable"}</div>
            </div>
          </div>
          <div className="space-y-3">
            {SPEC.slice(4).map(([k, d], i) => (
              <div key={k} onMouseEnter={() => setHl(i + 4)} onMouseLeave={() => setHl(-1)} className={`rounded-2xl border p-4 transition ${hl === i + 4 ? "border-[#ff8ad8] bg-[#ff8ad8]/10" : "border-white/10"}`}>
                <div className="mono-label text-[10px] text-[#ff8ad8]">0{i + 5} · {k}</div>
                <div className="mt-1 text-sm text-white/75">{d}</div>
              </div>
            ))}
            <div className="rounded-2xl border border-dashed border-white/20 p-4 text-sm text-white/50">Blooming is involuntary at first. With practice, some learn control.</div>
          </div>
        </div>
      </section>

      {/* three laws */}
      <section className="mx-auto max-w-[1400px] py-20">
        <SecHead eyebrow="01 · the three laws" title="What the Bloom" em="obeys." />
        <div className="divide-y divide-white/12 border-y border-white/12">
          {LAWS.map(([n, t, d]) => (
            <Reveal key={n} className="grid items-start gap-6 py-10 md:grid-cols-[260px_1fr_1.4fr]">
              <div className="font-fraunces text-[110px] font-black italic leading-[0.8] stroke-text text-[#b794ff]">{n}</div>
              <h3 className="font-fraunces text-3xl">{t}</h3>
              <p className="text-lg leading-relaxed text-white/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* price */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="02 · gifts & their price" title="Not superpowers." em="Perception and influence.">Heightened senses and extrasensory perception. Never raw power.</SecHead>
        <div className="grid gap-5 md:grid-cols-[1fr_1.4fr]">
          <div className="rounded-3xl border border-white/10 bg-[#0e0919] p-8">
            <div className="mono-label mb-4 text-[10px] text-white/40">what a gift cannot do</div>
            {["Super-strength", "Laser eyes", "Flight", "World-shattering destruction"].map((x) => (
              <div key={x} className="relative py-2 font-fraunces text-3xl text-white/45">
                {x}
                <span className="absolute left-0 right-0 top-1/2 h-[2px] -rotate-1 bg-[#ff5d73]" />
              </div>
            ))}
            <p className="mt-6 text-sm text-white/50">Most gifted people spend their lives trying to control a gift, not to gain a bigger one.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0e0919] p-8">
            <div className="mono-label mb-4 text-[10px] text-white/40">typical presentations · pick one</div>
            <div className="flex flex-wrap gap-2">
              {TOLLS.map((x, i) => (
                <button key={x.k} onClick={() => setTl(i)} className={`rounded-full border px-4 py-2 text-sm transition ${tl === i ? "border-[#ff8ad8] bg-[#ff8ad8] text-black" : "border-white/20 text-white/70 hover:border-white/50"}`}>{x.k}</button>
              ))}
            </div>
            <div key={tl} className="pop mt-6">
              {[["Energy drain", t.e], ["Strain", t.s]].map(([l, n]) => (
                <div key={l as string} className="mb-4">
                  <div className="mono-label mb-1 flex justify-between text-[10px] text-white/50"><span>{l as string}</span><span>after one use</span></div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[#ff8ad8] to-[#ffd23f] transition-all duration-700" style={{ width: `${n}%` }} /></div>
                </div>
              ))}
              <p className="text-lg leading-relaxed text-white/75">{t.d}</p>
            </div>
          </div>
        </div>
      </section>

      {/* detection */}
      <section className="mx-auto max-w-[1400px] py-16">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="mono-label text-[#b794ff]">03 · detection</div>
            <h2 className="mt-3 font-fraunces text-5xl font-light leading-tight">There is no way to <em className="font-bold text-[#7de3ff]">tell.</em></h2>
            <p className="mt-5 text-lg text-white/65">A calm or dormant carrier is indistinguishable from anyone else. No genetic test, no scan, no radar finds latent potential before the first emotional trigger. Two gifted people cannot sense each other.</p>
            <button onClick={strike} className="mt-6 rounded-full bg-[#7de3ff] px-6 py-3 text-sm font-semibold text-black transition hover:scale-105">Stress the room</button>
            <p className="mono-label mt-3 text-[10px] text-white/40">84 people · you cannot guess who</p>
          </div>
          <div className="grid grid-cols-12 gap-2 rounded-3xl border border-white/10 bg-[#0e0919] p-6">
            {Array.from({ length: 84 }).map((_, i) => (
              <div key={i} className="relative aspect-square">
                <div className="absolute inset-0 rounded-full bg-white/15" />
                {lit.includes(i) ? <Bloom kind={["lily", "rose", "iris", "poppy", "daisy", "orchid"][i % 6]} color={["#ff8ad8", "#7de3ff", "#ffd23f", "#c9a8ff"][i % 4]} size={46} className="pop absolute -left-1.5 -top-1.5" /> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* resonance */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="04 · gift resonance" title="When two gifts" em="collide.">Under extreme shared emotion and physical closeness, two gifts can produce an effect neither has alone. Confirmed at SACRAMENT, Maine, in 2005.</SecHead>
        <div className="grid gap-5 md:grid-cols-[1.3fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0e0919] p-8">
            <div className="relative h-[280px]">
              {[["#ff8ad8", -1, "Damien"], ["#7de3ff", 1, "Rose"]].map(([c, dir, n]) => (
                <div key={n as string} className="absolute left-1/2 top-1/2 h-48 w-48 rounded-full border-2 mix-blend-screen transition-transform duration-300" style={{ borderColor: c as string, background: `radial-gradient(${c}55, transparent 70%)`, transform: `translate(-50%,-50%) translateX(${(dir as number) * (1 - res / 100) * 150 + (dir as number) * 20}px)` }}>
                  <div className="mono-label absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px]" style={{ color: c as string, transform: `translateX(${(dir as number) * 34}px)` }}>{n as string}</div>
                </div>
              ))}
              {collide ? <div className="pop absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"><Bloom kind="marigold" color="#ffffff" size={160} float /></div> : null}
            </div>
            <input type="range" min={0} max={100} value={res} onChange={(e) => setRes(+e.target.value)} className="mt-2 w-full text-[#ff8ad8]" />
            <div className="mono-label mt-2 flex justify-between text-[10px] text-white/45"><span>apart</span><span>shared emotion & proximity →</span><span>collision</span></div>
            <p className="mt-4 min-h-[48px] text-lg text-white/80">{collide ? "Unpredictable. Neither of them could have done this alone." : res > 55 ? "The edges are touching. Voices go up." : "Two people, two gifts, one hallway."}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0e0919] p-8">
            <div className="mono-label text-[10px] text-[#ff8ad8]">case file · 2005–2006</div>
            <p className="mt-4 text-white/70">Damien Sinclair and Rose Bly fought and their gifts collided. Rose vanished from perception and memory — “the girl in red”, seen only in glimpses and Polaroids — until Nico Ferrari and Sinclair triggered a counter-resonance a year later, restoring her.</p>
            <p className="mt-4 text-sm text-white/50">In 2012 it is cited in academic and regulatory debates as proof of why uncontrolled clashes are dangerous, and studied cautiously by Elodie Lavigne and neuro-researchers.</p>
            <Link to="/people" className="mono-label mt-6 inline-block text-[10px] text-[#b794ff]">see the people involved →</Link>
          </div>
        </div>
      </section>

      {/* blockers */}
      <section className="mx-auto max-w-[1400px] py-16 pb-24">
        <SecHead eyebrow="05 · blockers" title="One formula" em="actually works." >Valerian Moss's first-generation blockers, produced by Asklepios, are prescription-only and strictly voluntary in 2012. Herbal sedatives help with panic and post-bloom migraines — they do not block the Bloom.</SecHead>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Blockers", "Dampen limbic hyper-reactivity so the trigger never fires. Side effects: mild fatigue, headaches, and at higher doses, emotional blunting.", "#3fd2c2", "asklepios"],
            ["Therapy & faith", "CBT, trigger-control training, spiritual communities. Slower, with the gift intact — and a different kind of risk.", "#f0a23e", "openroot"],
            ["Nothing at all", "Many gifted people whose bloom is manageable choose neither. Whole regions and communities refuse blockers on principle.", "#86e07a", "quiet"],
          ].map(([t, d, c, id], i) => (
            <button key={t} onClick={() => setPath(i)} className="rounded-3xl border p-7 text-left transition" style={{ borderColor: path === i ? (c as string) : "#ffffff1f", background: path === i ? (c as string) + "18" : "#0e0919" }}>
              <div className="font-fraunces text-3xl" style={{ color: c as string }}>{t}</div>
              <p className="mt-3 text-white/65">{d}</p>
              {path === i ? <Link to={`/s/${id}`} className="mono-label mt-5 inline-block text-[10px]" style={{ color: c as string }}>visit their site →</Link> : null}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
