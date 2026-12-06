import { useMemo, useState } from "react";
import { Comments } from "../components/Comments";
import { GhostSlot } from "../components/Portrait";

const VOWS = [
  ["I", "The mind is a temple. No one enters uninvited."],
  ["II", "A feeling is a feeling. A flower is a confession."],
  ["III", "We do not bloom. We do not bless the blooming."],
  ["IV", "We stand at the door of every house of contagion, and we speak."],
  ["V", "We mourn the lost. We will not be moved."],
];
const SIGNS = ["A colleague who is suddenly very easy to agree with", "A warmth in the room that no one can account for", "A forgotten argument you no longer recall winning", "A friend who 'just knows' what you were going to say", "A sleep too deep after an afternoon of company", "A calm you did not choose", "A flower. Any flower. Even once."];

export default function AshenVow() {
  const [chk, setChk] = useState<number[]>([]);
  const ash = useMemo(() => Array.from({ length: 34 }, (_, i) => ({ l: (i * 37) % 100, d: (i * 1.7) % 14, t: 12 + ((i * 5) % 12), s: 2 + (i % 4) })), []);
  const n = chk.length;
  return (
    <div className="relative overflow-hidden bg-[#0b0b0b] font-source text-[#d6d6d6]">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">{ash.map((a, i) => <i key={i} className="absolute top-0 rounded-full bg-[#d6d6d6]" style={{ left: `${a.l}%`, width: a.s, height: a.s, opacity: 0, animation: `ash ${a.t}s linear ${a.d}s infinite` }} />)}</div>
      <header className="relative z-10 flex flex-col items-center gap-2 border-b border-white/15 px-6 py-8 text-center">
        <div className="font-cormorant text-5xl leading-none">∅</div>
        <div className="font-cormorant text-sm font-bold uppercase tracking-[0.6em]">Order of the Ashen Vow</div>
        <nav className="mt-3 flex gap-8 font-mono2 text-[11px] uppercase tracking-[0.25em] text-white/50"><span>Doctrine</span><span>Pamphlets</span><span>The Door</span></nav>
      </header>

      <section className="relative z-10 mx-auto max-w-5xl px-6 py-28 text-center">
        <div className="mx-auto mb-10 h-24 w-px bg-gradient-to-b from-transparent to-[#ff5a1f]" />
        <h1 className="font-cormorant text-[clamp(52px,10vw,150px)] font-bold uppercase leading-[0.9] tracking-[0.04em]">The garden<br />is the <span className="text-[#ff5a1f]">grave.</span></h1>
        <p className="mx-auto mt-10 max-w-xl font-cormorant text-3xl italic text-white/75">The mind is a temple. We are its wall.</p>
        <p className="mx-auto mt-6 max-w-xl text-white/50">A contagion does not need to touch you. It needs only to be admired. Read the vows; come to the door.</p>
      </section>

      <section className="relative z-10 border-y border-white/15">
        {VOWS.map(([n2, t]) => <div key={n2} className="group grid items-center gap-4 border-b border-white/10 px-6 py-8 transition hover:bg-[#ff5a1f]/10 md:grid-cols-[180px_1fr] md:px-16"><div className="font-cormorant text-7xl font-bold leading-none text-white/20 transition group-hover:text-[#ff5a1f]">{n2}</div><div className="font-cormorant text-3xl leading-snug md:text-5xl">{t}</div></div>)}
      </section>

      <section className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1fr]">
        <div>
          <div className="font-mono2 text-[11px] uppercase tracking-[0.3em] text-[#ff5a1f]">Pamphlet no. 7</div>
          <h2 className="mt-3 font-cormorant text-5xl font-bold uppercase leading-none tracking-wide">Seven signs your household is contaminated</h2>
          <p className="mt-5 text-white/55">Mark each that you recognise. Be honest. We will not see your answers.</p>
          <div className="mt-8 space-y-2">{SIGNS.map((s, i) => { const on = chk.includes(i); return <button key={s} onClick={() => setChk(on ? chk.filter((x) => x !== i) : [...chk, i])} className="flex w-full items-start gap-4 border border-white/15 p-4 text-left transition hover:border-white/50"><span className={`mt-1 grid h-4 w-4 shrink-0 place-items-center border ${on ? "border-[#ff5a1f] bg-[#ff5a1f] text-black" : "border-white/40"} text-[10px]`}>{on ? "✕" : ""}</span><span className={on ? "text-white" : "text-white/70"}>{s}</span></button>; })}</div>
        </div>
        <div className="self-start border border-white/20 p-10 text-center md:sticky md:top-24">
          <div className="font-cormorant text-[160px] font-bold leading-none text-[#ff5a1f]">{n}</div>
          <div className="font-mono2 text-[11px] uppercase tracking-[0.3em] text-white/50">of seven</div>
          <p className="mt-6 font-cormorant text-3xl italic leading-snug">{n === 0 ? "You are clean. Watch the others." : n < 3 ? "Observe, and do not speak of it." : n < 6 ? "Come to the door." : "Come to the door tonight. Come alone."}</p>
          <p className="mt-6 text-xs text-white/35">This is not a diagnostic test. It is a courtesy.</p>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/15 bg-[#111] px-6 py-16 md:px-16">
        <div className="mx-auto max-w-6xl">
          <h3 className="font-cormorant text-4xl font-bold uppercase tracking-wide">At the door</h3>
          <div className="mt-8 grid gap-0 md:grid-cols-3">{[["Tuesday", "Open Root · the front steps", "6:00"], ["Thursday", "The clinic outpatient wing", "7:30"], ["Saturday", "The square · sermon", "11:00"]].map(([a, b, c]) => <div key={a} className="border border-white/15 p-6"><div className="font-mono2 text-[11px] uppercase tracking-[0.3em] text-[#ff5a1f]">{a}</div><div className="mt-2 font-cormorant text-3xl">{b}</div><div className="mt-4 font-mono2 text-2xl text-white/40">{c}</div></div>)}</div>
          <div className="mt-12 grid max-w-md grid-cols-2 gap-4"><GhostSlot role="The Speaker · no photographs" className="text-white" /><GhostSlot role="Brother at the door" className="text-white" /></div>
        </div>
      </section>

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-20">
        <Comments id="ashenvow" title="Testimonies" sub="Speak plainly. We will read what we choose." namePh="Name, or none" textPh="What happened to you…" btn="Bear witness" likeIcon="Amen" today="this week" seed={[
          { n: "Brother T.", t: "I felt it in the house. A warmth that wasn't mine. We burned the flowers from the windowsill, and the warmth went out.", d: "last week", l: 38 },
          { n: "Sister M.", t: "Since the first sermon I sleep. I don't dream. I have never been so calm. I do not know why this frightens my sister.", d: "last week", l: 52 },
          { n: "A former follower", t: "Calm is not the same as free. Please ask who the Speaker is, and why you stop wanting to ask.", d: "last week", l: 3 },
        ]} cls={{ wrap: "", head: "font-cormorant text-5xl font-bold uppercase tracking-wide", sub: "mt-2 text-white/45", form: "mt-6 grid max-w-xl gap-3", input: "w-full border border-white/25 bg-transparent px-4 py-3 outline-none focus:border-[#ff5a1f]", btn: "w-fit border border-[#ff5a1f] px-6 py-2.5 font-mono2 text-xs uppercase tracking-[0.25em] text-[#ff5a1f] hover:bg-[#ff5a1f] hover:text-black", list: "mt-10 divide-y divide-white/15 border-y border-white/15", item: "py-6", name: "font-mono2 text-[11px] uppercase tracking-[0.3em] text-[#ff5a1f]", text: "mt-2 font-cormorant text-2xl leading-snug", meta: "mt-3 flex justify-between font-mono2 text-[10px] uppercase tracking-widest text-white/35", like: "hover:text-[#ff5a1f]" }} />
      </div>
      <footer className="relative z-10 border-t border-white/15 px-6 py-8 text-center font-mono2 text-[10px] uppercase tracking-[0.4em] text-white/30">∅ · what is burned is not lost · it is clean</footer>
    </div>
  );
}
