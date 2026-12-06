import { useState } from "react";
import img from "../assets/sacrament.jpg";
import { Comments } from "../components/Comments";
import { Portrait } from "../components/Portrait";
import { peopleOf } from "../data/people";

const BUILD = [
  { id: "hall", n: "Main Hall", x: 48, y: 36, d: "Gothic-modern: stone and glass. The oldest building. The clock has never been set right." },
  { id: "lab", n: "Research Wing", x: 66, y: 28, d: "Neuro-botany labs and quiet rooms for resonance work. Doors are heavier than they look." },
  { id: "lib", n: "The Library", x: 34, y: 28, d: "Floriography, case histories, and a reading room named for a Moscow psychiatrist." },
  { id: "dorm", n: "Dorm East", x: 24, y: 50, d: "First-year housing. A small brass plaque in the third-floor hallway has no text on it." },
  { id: "green", n: "Greenhouse", x: 72, y: 50, d: "Where students practise controlled blooms among ordinary plants." },
];

export default function Sacrament() {
  const [b, setB] = useState("hall");
  const [loc, setLoc] = useState<"me" | "ru">("me");
  const bd = BUILD.find((x) => x.id === b)!;
  const ppl = peopleOf("sacrament");
  return (
    <div className="bg-[#13080e] font-jost text-[#f0d9de]">
      <header className="flex flex-wrap items-center gap-6 border-b border-[#c04a63]/30 px-8 py-5">
        <div className="flex items-center gap-4"><div className="grid h-12 w-12 place-items-center rounded-full border border-[#c04a63] font-playfair text-xl text-[#c04a63]">†</div><div><div className="font-playfair text-2xl font-bold tracking-[0.18em]">SACRAMENT</div><div className="text-[10px] uppercase tracking-[0.35em] text-[#f0d9de]/50">University · est. 1985 · Maine</div></div></div>
        <nav className="ml-auto hidden gap-7 text-xs uppercase tracking-[0.25em] text-[#f0d9de]/65 lg:flex">{["Admissions", "Bloom Studies", "Campus", "Dorofeev", "Alumni"].map((x) => <span key={x} className="cursor-pointer hover:text-[#c04a63]">{x}</span>)}</nav>
      </header>

      <section className="relative mx-auto grid max-w-[1300px] items-center gap-10 px-8 py-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="text-xs uppercase tracking-[0.4em] text-[#c04a63]">Miramere Lake · Northern Maine</div>
          <h1 className="mt-4 font-playfair text-[clamp(44px,7vw,104px)] font-bold leading-[0.98]">Where the deep research has lived <em className="text-[#c04a63]">since 1985.</em></h1>
          <p className="mt-6 max-w-lg text-lg font-light leading-relaxed text-[#f0d9de]/75">Legitimate degrees across the humanities, sciences and arts. A faculty that studies the Bloom — and a campus that understands it. Isolated, rigorous, quietly extraordinary.</p>
          <div className="mt-8 flex gap-3"><button className="bg-[#c04a63] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-white">Visit the campus</button><button className="border border-[#f0d9de]/40 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.25em]">Apply</button></div>
        </div>
        <div className="relative mx-auto w-full max-w-[460px]"><img src={img} alt="SACRAMENT campus at dusk" className="m-arch h-[560px] w-full object-cover" /><div className="m-arch pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#c04a63]/60" /><div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-[#13080e] px-5 py-2 font-playfair text-sm italic text-[#c04a63]">Lux in tenebris, flos in lumine</div></div>
      </section>

      <section className="mx-auto max-w-[1300px] px-8 py-16">
        <div className="mb-8 text-xs uppercase tracking-[0.4em] text-[#c04a63]">The campus</div>
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#c04a63]/30 bg-[#1a0c14]">
            <svg viewBox="0 0 100 62" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
              <path d="M12 38 C14 22 40 14 58 18 C76 20 88 30 84 44 C80 56 50 58 30 54 C16 51 11 46 12 38Z" fill="#1d3b4c" opacity=".7" /><path d="M12 38 C14 22 40 14 58 18 C76 20 88 30 84 44 C80 56 50 58 30 54 C16 51 11 46 12 38Z" fill="none" stroke="#7de3ff" strokeOpacity=".35" strokeWidth=".3" />
              {Array.from({ length: 60 }).map((_, i) => <path key={i} d={`M${(i * 17) % 100} ${(i * 11) % 62} l1.2 3 h-2.4Z`} fill="#0e2418" opacity=".7" />)}
            </svg>
            <div className="absolute left-4 top-3 text-[10px] uppercase tracking-[0.3em] text-white/30">N ↑</div>
            <div className="absolute bottom-3 right-4 text-[10px] uppercase tracking-[0.3em] text-white/45">Miramere Lake</div>
            <div className="absolute bottom-4 left-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/50"><i className="h-2 w-2 rounded-full bg-[#7fa3dd]" />Mills Crossing, 4 mi south</div>
            {BUILD.map((x) => <button key={x.id} onClick={() => setB(x.id)} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x.x}%`, top: `${x.y + 6}%` }}><span className={`block h-5 w-5 rounded-full border-2 transition ${b === x.id ? "scale-150 border-[#c04a63] bg-[#c04a63] shadow-[0_0_20px_#c04a63]" : "border-white/60 bg-[#13080e]"}`} /></button>)}
          </div>
          <div key={bd.id} className="pop rounded-3xl border border-[#c04a63]/30 p-8"><div className="text-xs uppercase tracking-[0.3em] text-[#c04a63]">Selected</div><h3 className="mt-2 font-playfair text-4xl font-bold">{bd.n}</h3><p className="mt-4 text-lg font-light leading-relaxed text-[#f0d9de]/75">{bd.d}</p></div>
        </div>
      </section>

      <section className="border-y border-[#c04a63]/30 bg-[#1a0c14] px-8 py-16">
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-8 text-xs uppercase tracking-[0.4em] text-[#c04a63]">Bloom Studies</div>
          <div className="grid gap-px bg-[#c04a63]/30 md:grid-cols-3">{[["Lectures", ["Bloom neurobiology", "History of gifted individuals", "Floriography", "Ethics of ability use"]], ["Practical sessions", ["Small-group trigger exercises", "Control and refinement", "Emotional regulation", "Resonance safety"]], ["Individual work", ["One-on-one faculty coaching", "Cognitive-therapy referrals", "Support for erratic gifts"]]].map(([h, l], i) => <div key={h as string} className="bg-[#1a0c14] p-8"><div className="font-playfair text-6xl font-bold text-[#c04a63]/30">0{i + 1}</div><h3 className="font-playfair text-2xl font-bold">{h as string}</h3><ul className="mt-4 space-y-2 text-sm font-light text-[#f0d9de]/75">{(l as string[]).map((x) => <li key={x}>— {x}</li>)}</ul></div>)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-8 py-16">
        <div className="mb-6 flex gap-2">{([["me", "SACRAMENT, Maine"], ["ru", "Dorofeev Institute, Moscow"]] as const).map(([k, l]) => <button key={k} onClick={() => setLoc(k)} className={`border px-5 py-2.5 text-xs uppercase tracking-[0.25em] ${loc === k ? "border-[#c04a63] bg-[#c04a63] text-white" : "border-[#f0d9de]/30"}`}>{l}</button>)}</div>
        <div key={loc} className="pop grid gap-8 md:grid-cols-[1fr_1.4fr]"><h2 className="font-playfair text-5xl font-bold leading-tight">{loc === "me" ? "A university built for one daughter." : "A clinic older than the century."}</h2>
          <ol className="space-y-5 border-l border-[#c04a63]/50 pl-8">{(loc === "me" ? [["1985", "Adam Thompson founds SACRAMENT after Lily blooms white lilies."], ["1987", "The first class is enrolled."], ["2005", "A resonance incident. Resonance becomes the first safety lecture."]] : [["1890s", "Pyotr Dorofeev opens a private clinic for patients with luminous episodes."], ["1930s", "Closed by Soviet authorities. Dorofeev is arrested. His fate is unknown."], ["1995", "Restored with funds from Adam Thompson; partner of SACRAMENT."]]).map(([y, t]) => <li key={y} className="relative"><span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full bg-[#c04a63]" /><div className="font-playfair text-2xl font-bold text-[#c04a63]">{y}</div><p className="text-[#f0d9de]/75">{t}</p></li>)}</ol></div>
      </section>

      <section className="px-8 pb-16">
        <div className="mx-auto max-w-[1300px]"><div className="mb-8 text-xs uppercase tracking-[0.4em] text-[#c04a63]">Founders & alumni</div>
          <div className="noscroll flex gap-6 overflow-x-auto pb-4">{ppl.map((p) => <div key={p.slug} className="w-[210px] shrink-0"><Portrait p={p} tone="#c04a63" className="m-arch" /><div className="mt-4 font-playfair text-xl font-bold">{p.name}</div><div className="text-xs text-[#f0d9de]/55">{p.role}</div></div>)}</div></div>
      </section>

      <div className="border-t border-[#c04a63]/30 bg-[#1a0c14] px-8 py-16"><div className="mx-auto max-w-[1300px]">
        <Comments id="sacrament" title="Alumni notes & the noticeboard" sub="Moderated by the Office of Student Life." namePh="Name, class year" textPh="A note for the board…" btn="Pin to board" likeIcon="†" today="this term" seed={[
          { n: "'09, Neurobotany", t: "To whoever left the white lilies on the Library steps: thank you. We are all still deciding what they mean.", d: "this term", l: 18 },
          { n: "Student Life", t: "Reminder: resonance exercises are strictly supervised. Please do not argue in the east stairwell.", d: "this term", l: 44 },
          { n: "'11, Law", t: "Lost: one Polaroid, third-floor Dorm East. Do not try to remember who is in it.", d: "last term", l: 61 },
        ]} cls={{ wrap: "", head: "font-playfair text-4xl font-bold", sub: "mt-2 text-[#f0d9de]/55", form: "mt-6 grid max-w-xl gap-3", input: "w-full border border-[#c04a63]/40 bg-transparent px-4 py-3 outline-none focus:border-[#c04a63]", btn: "w-fit bg-[#c04a63] px-8 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white", list: "mt-10 grid gap-5 md:grid-cols-3", item: "border border-[#c04a63]/30 p-6", name: "text-[11px] uppercase tracking-[0.3em] text-[#c04a63]", text: "mt-3 font-playfair text-lg italic leading-snug", meta: "mt-4 flex justify-between text-[10px] uppercase tracking-widest text-[#f0d9de]/40", like: "hover:text-[#c04a63]" }} />
      </div></div>
      <footer className="border-t border-[#c04a63]/30 px-8 py-6 text-center text-[10px] uppercase tracking-[0.4em] text-[#f0d9de]/40">SACRAMENT University · Miramere Lake, Maine · Partner: Dorofeev Institute, Moscow</footer>
    </div>
  );
}
