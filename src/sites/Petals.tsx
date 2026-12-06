import { useMemo, useState } from "react";
import { Comments } from "../components/Comments";
import { Bloom } from "../components/Bloom";
import { TattooAd, RetreatAd } from "../components/Ads";
import { GhostSlot } from "../components/Portrait";
import { flowerById } from "../data/flowers";

type V = { E: number; A: number; C: number; N: number; O: number };
const TRAITS = ["E", "A", "C", "N", "O"] as const;
const QF = [
  { id: "sunflower", v: { E: 0.85, A: 0.85, C: 0.55, N: 0.25, O: 0.5 }, tag: "You bring the warm weather.", d: "You charge people with energy and see the good in a grey day. Open, friendly, generous with attention — you need the room to be bright. Under all that sunshine there is real resilience: you hold the line when it matters." },
  { id: "daisy", v: { E: 0.4, A: 0.9, C: 0.6, N: 0.65, O: 0.5 }, tag: "Honest, soft, loyal in every petal.", d: "People tell you the things they tell no one, because there are no masks on you. Devoted and caring — and more sensitive than you let on. The plainest flower is often the deepest feeler." },
  { id: "rose", v: { E: 0.7, A: 0.35, C: 0.7, N: 0.3, O: 0.6 }, tag: "Beauty, passion, defending what's yours.", d: "You don't bend. You have confidence and inner force; the thorns are not aggression but a way to protect what you love. Direct, dependable, unafraid of space. People are drawn to you, and learn to respect your boundaries." },
  { id: "lily", v: { E: 0.4, A: 0.65, C: 0.8, N: 0.3, O: 0.7 }, tag: "Harmony, grace, an inner quiet.", d: "A person of order and depth. You love beauty in its quiet forms: everything in its place, aesthetic and calm. Steady, never frantic. People who need peace find it near you." },
  { id: "orchid", v: { E: 0.25, A: 0.6, C: 0.6, N: 0.75, O: 0.85 }, tag: "Mystery, depth, sensitivity.", d: "A rare flower: finely tuned, deep, with a rich inner world. Music, words, other people's pain reach you — and you aren't ashamed of it. You need particular care and your own space; those who earn your trust receive remarkable loyalty." },
  { id: "periwinkle", v: { E: 0.3, A: 0.85, C: 0.7, N: 0.55, O: 0.45 }, tag: "Fidelity, modesty, constancy.", d: "Reliability itself. You don't shout, you don't chase the centre of attention, but anyone can lean on you. You keep relationships, remember what matters and keep your word." },
  { id: "poppy", v: { E: 0.65, A: 0.5, C: 0.3, N: 0.55, O: 0.9 }, tag: "Dreaming, bright, free.", d: "An improvised flower. Vivid, spontaneous and imaginative — plans stifle you and routine puts you out. You are drawn to the new, the strange, the beautiful, and you change course without fear. You light up others, and sometimes yourself — fast, bright, unforgettable." },
  { id: "cactus", v: { E: 0.3, A: 0.3, C: 0.8, N: 0.35, O: 0.45 }, tag: "Self-sufficiency, endurance, independence.", d: "You don't need constant feeding from outside. Independent and tough with clear boundaries, you cope alone and spend nothing on the pointless. Behind the prickle hides dependability, and the ability to survive where others give up." },
];
const QS: Record<string, [string, [string, number][]][]> = {
  E: [["You arrive at a party where you hardly know anyone. For the first ten minutes you…", [["Introduce yourself to people", 2], ["Stay near the people you know", 1], ["Find a quiet corner and watch", 0]]], ["The perfect Friday night is…", [["Loud bar, new faces", 2], ["Dinner with two or three close friends", 1], ["Home, a series, nobody calling", 0]]], ["You're asked to speak in front of thirty people.", [["Thrilled — I love a stage", 2], ["I'll manage if I must", 1], ["Absolute torture", 0]]]],
  A: [["A friend asks you to help them move on your day off.", [["Yes, instantly, even if inconvenient", 2], ["If it's really needed", 1], ["Sorry, busy", 0]]], ["A coworker gets the promotion you wanted.", [["Genuinely happy for them", 2], ["Mixed feelings, nothing visible", 1], ["Annoyed and resentful", 0]]], ["In an argument you mostly…", [["Look for common ground", 2], ["Hold my position, politely", 1], ["Need to win", 0]]]],
  C: [["Your desk is usually…", [["Everything in its place", 2], ["Creative chaos", 1], ["Pure chaos, and I'm fine", 0]]], ["A deadline is a week away. You…", [["Start immediately", 2], ["Spread it over a few days", 1], ["Do it the night before", 0]]], ["When plans fall apart, you…", [["Get really irritated", 2], ["Feel it a bit", 1], ["Rearrange easily", 0]]]],
  N: [["A loved one hasn't answered in a day. You…", [["Worry; the dark thoughts come", 2], ["Notice but don't spiral", 1], ["Everyone has things to do", 0]]], ["Before an important event you…", [["Barely sleep", 2], ["Feel a little nervous", 1], ["Hardly notice", 0]]], ["Your emotions are…", [["Vivid — I can flare up", 2], ["Moderate", 1], ["Level", 0]]]],
  O: [["In an unfamiliar city your route is…", [["Wherever my feet go", 2], ["A mix of known and new", 1], ["A plan I've already checked", 0]]], ["An unfamiliar dish on the menu. You…", [["Order it to find out", 2], ["Ask what's popular", 1], ["Take the familiar one", 0]]], ["A sudden chance to change careers.", [["Gladly try something new", 2], ["Think about it, scared", 1], ["Stay in my groove", 0]]]],
};
const QUESTIONS = [0, 1, 2].flatMap((i) => TRAITS.map((t) => ({ t, q: QS[t][i] })));
const HORO: [string, string, string][] = [["laurel", "Will run the meeting. Has read your file.", "Do not ask for credit."], ["rose", "Honest to a fault; says what the room is thinking.", "Do not date. (You will.)"], ["thistle", "Never forgives a slight. Never makes one.", "Do not date. Eleven pages."], ["sunflower", "Hired for 'charm'. Knows exactly why.", "Don't take them for granted."], ["iris", "Delivers the news you didn't want, kindly.", "Listen the first time."], ["poppy", "Brilliant by Tuesday. Gone by Friday.", "Do not give them a spreadsheet."], ["daisy", "The only one the cat likes.", "Never underestimate."], ["cactus", "Eats lunch alone and out-performs you.", "Leave a note, not a visit."]];

export default function Petals() {
  const [step, setStep] = useState(-1);
  const [sc, setSc] = useState<V>({ E: 0, A: 0, C: 0, N: 0, O: 0 });
  const [pa, setPa] = useState("rose");
  const [pb, setPb] = useState("thistle");
  const res = useMemo(() => {
    const norm = Object.fromEntries(TRAITS.map((t) => [t, sc[t] / 6])) as V;
    const rank = QF.map((f) => ({ f, d: Math.sqrt(TRAITS.reduce((s, t) => s + (norm[t] - f.v[t]) ** 2, 0)) })).sort((a, b) => a.d - b.d);
    return { a: rank[0].f, b: rank[1].f };
  }, [sc]);
  const answer = (t: string, v: number) => { setSc({ ...sc, [t]: sc[t as keyof V] + v }); setStep(step + 1); };
  const reset = () => { setSc({ E: 0, A: 0, C: 0, N: 0, O: 0 }); setStep(-1); };
  const done = step >= QUESTIONS.length;
  const fA = QF.find((f) => f.id === pa) ?? QF[2], fB = QF.find((f) => f.id === pb) ?? QF[0];
  const dist = Math.sqrt(TRAITS.reduce((s, t) => s + (fA.v[t] - fB.v[t]) ** 2, 0));
  const score = Math.max(7, Math.round(100 - dist * 62 + (pa === pb ? 10 : 0)));
  const verdict = score >= 70 ? ["Harmonize", "An intuitive pair. Teamwork, understanding, shared silences. Suspiciously easy."] : score >= 42 ? ["Friction & fire", "Different weather systems. Interesting dinners, difficult Sundays."] : ["Volatile", "Opposites at the wrong frequency. Do not argue in the stairwell."];
  const fl = (id: string) => flowerById(id)!;
  return (
    <div className="bg-gradient-to-b from-[#3b0a52] via-[#4a1066] to-[#2a0640] font-jost text-white">
      <div className="flex justify-between bg-black/30 px-6 py-1.5 text-[10px] uppercase tracking-[0.3em] text-white/70"><span>Issue 14 · Spring 2012</span><span>$4.99 · The magazine that bloomed first</span></div>
      <header className="px-6 pb-4 pt-8 text-center"><h1 className="font-bodoni text-[clamp(64px,13vw,200px)] font-black italic leading-[0.85] tracking-tight" style={{ background: "linear-gradient(180deg,#fff,#ffb3f0 60%,#e77bff)", WebkitBackgroundClip: "text", color: "transparent" }}>Petals &amp; Curls</h1><nav className="mt-3 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.3em] text-white/70">{["Quiz", "Pairings", "Horoscopes", "Mailbag"].map((x) => <span key={x}>{x}</span>)}</nav></header>

      <section className="mx-auto grid max-w-[1200px] gap-10 px-6 py-12 lg:grid-cols-[360px_1fr]">
        <div className="relative mx-auto w-full max-w-[360px]"><GhostSlot role="Cover portrait" className="rounded-xl bg-white/5 text-white" /><div className="absolute inset-x-4 top-4 space-y-1 font-bodoni text-lg font-black italic leading-tight text-[#ffe94a] drop-shadow">{["IS YOUR BOSS A LAUREL?", "WHY YOU SHOULDN'T DATE A THISTLE", "5 SIGNS YOUR DESK IS A MARIGOLD"].map((x) => <div key={x}>{x}</div>)}</div></div>
        <div className="self-center"><div className="inline-block bg-[#ffe94a] px-3 py-1 text-xs font-bold uppercase tracking-[0.3em] text-[#3b0a52]">Cover story</div><h2 className="mt-4 font-bodoni text-6xl font-black italic leading-[0.95] md:text-8xl">Which flower are you — <span className="text-[#ffb3f0]">even if you don't bloom?</span></h2><p className="mt-5 max-w-xl text-lg text-white/75">Fifteen questions, five minutes, one very serious answer. Take it at your desk. Take it during the meeting.</p><button onClick={() => document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" })} className="mt-8 rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-[#3b0a52] transition hover:scale-105">Take the quiz ↓</button></div>
      </section>

      <section id="quiz" className="px-6 py-14"><div className="mx-auto max-w-3xl rounded-[2.5rem] bg-white p-8 text-[#3b0a52] shadow-2xl md:p-12">
        {step === -1 ? <div className="text-center"><Bloom kind="orchid" color="#c46bff" size={140} float className="mx-auto" /><h3 className="font-bodoni text-5xl font-black italic">Which flower are you?</h3><p className="mt-3 text-[#3b0a52]/70">Answer without thinking. The first thing that answers is the real you. There are no right answers — only yours.</p><button onClick={() => setStep(0)} className="mt-8 rounded-full bg-[#c46bff] px-10 py-4 font-bold uppercase tracking-widest text-white">Begin</button></div> : !done ? (
          <div key={step} className="pop"><div className="h-1.5 rounded-full bg-[#3b0a52]/10"><div className="h-full rounded-full bg-gradient-to-r from-[#ff7bd0] to-[#c46bff] transition-all" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} /></div><div className="mt-2 text-xs uppercase tracking-widest opacity-50">Question {step + 1} of {QUESTIONS.length}</div><h3 className="mt-5 font-bodoni text-3xl font-bold leading-snug">{QUESTIONS[step].q[0]}</h3><div className="mt-6 space-y-3">{QUESTIONS[step].q[1].map(([l, v]) => <button key={l} onClick={() => answer(QUESTIONS[step].t, v)} className="block w-full rounded-2xl border-2 border-[#3b0a52]/10 bg-[#faf1ff] px-5 py-4 text-left text-lg transition hover:border-[#c46bff] hover:bg-white">{l}</button>)}</div></div>
        ) : (
          <div className="pop text-center"><div className="text-xs uppercase tracking-[0.3em] opacity-50">You are</div><div className="mt-2 grid place-items-center"><Bloom kind={res.a.id} color={fl(res.a.id).color} size={200} float strength={1.4} className="rounded-full bg-[#2a0640]" /></div><h3 className="font-bodoni text-6xl font-black italic">{fl(res.a.id).name}</h3><div className="mt-1 font-bodoni text-xl italic opacity-70">{res.a.tag}</div><p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">{res.a.d}</p><div className="mx-auto mt-6 max-w-xl rounded-2xl bg-[#faf1ff] p-4 text-sm"><b>With a hint of {fl(res.b.id).name}</b> — {res.b.tag.toLowerCase()}</div><p className="mt-4 text-[11px] opacity-50">Entertainment only. Real flowers are read by clinicians, not by quizzes. Your flower, if you have one, will let you know.</p><button onClick={reset} className="mt-6 rounded-full border-2 border-[#3b0a52] px-8 py-3 text-sm font-bold uppercase tracking-widest">Take it again</button></div>
        )}
      </div></section>

      <section className="px-6 py-14"><div className="mx-auto max-w-[1100px]">
        <div className="text-xs uppercase tracking-[0.3em] text-[#ffe94a]">petal astrology</div><h2 className="font-bodoni text-6xl font-black italic">Should you? Shouldn't you?</h2><p className="mt-2 max-w-xl text-white/65">Elodie Lavigne's pairing theory, popularized. Neurobiologists call it “petal astrology”. Your mother calls it “sweet”.</p>
        <div className="mt-8 grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">{[[pa, setPa], [pb, setPb]].map(([v, set], i) => { const f = QF.find((x) => x.id === v) ?? QF[0]; return <div key={i} className="rounded-3xl bg-white/10 p-6 text-center backdrop-blur"><Bloom kind={f.id} color={fl(f.id).color} size={120} className="mx-auto" float /><select value={v as string} onChange={(e) => (set as (s: string) => void)(e.target.value)} className="mt-2 w-full rounded-full border border-white/30 bg-[#2a0640] px-4 py-2 text-center font-bodoni text-xl font-bold italic">{QF.map((x) => <option key={x.id} value={x.id}>{fl(x.id).name}</option>)}</select></div>; })}<div className="order-first mx-auto grid h-36 w-36 place-items-center rounded-full border-4 border-[#ffe94a] text-center md:order-none"><div><div className="font-bodoni text-5xl font-black">{score}%</div><div className="text-[10px] uppercase tracking-widest text-[#ffe94a]">{verdict[0]}</div></div></div></div>
        <p className="mt-6 text-center font-bodoni text-2xl italic text-white/90">{verdict[1]}</p>
      </div></section>

      <section className="px-6 py-14"><div className="mx-auto max-w-[1200px]"><h2 className="font-bodoni text-6xl font-black italic">Office horoscopes</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{HORO.map(([k, a, b]) => <div key={k} className="rounded-3xl bg-white/10 p-6 backdrop-blur"><Bloom kind={k} color={fl(k).color} size={72} /><div className="font-bodoni text-3xl font-black italic">{fl(k).name}</div><p className="mt-2 text-sm text-white/80">{a}</p><div className="mt-3 border-t border-white/20 pt-3 text-[11px] font-bold uppercase tracking-widest text-[#ffe94a]">{b}</div></div>)}</div></div></section>

      <section className="px-6 py-14"><div className="mx-auto grid max-w-[1000px] gap-6 md:grid-cols-2"><TattooAd /><RetreatAd /></div></section>

      <div className="bg-[#2a0640] px-6 py-16"><div className="mx-auto max-w-[1000px]">
        <Comments id="petals" title="Mailbag" sub="Dear Petals… Letters are edited for length and for dignity." namePh="Signed, (a flower or a nickname)" textPh="Dear Petals & Curls…" btn="Send" likeIcon="♥" today="this issue" seed={[
          { n: "Frazzled in Fresno", t: "My boyfriend is a Thistle and says that's 'not a personality'. Your Thistle article was eleven pages of reasons why he's right. Help?", d: "Issue 14", l: 211 },
          { n: "A Daisy, allegedly", t: "I took the quiz four times. I got Daisy, Cactus, Orchid, and 'Rose, with a hint of tax lawyer'. Please advise.", d: "Issue 14", l: 134 },
          { n: "Anonymous (a real one)", t: "I actually bloom. Your pairings are cute. The pairings are wrong about me, but cute. Please stop calling it astrology — sort of.", d: "Issue 13", l: 342 },
        ]} cls={{ wrap: "", head: "font-bodoni text-6xl font-black italic", sub: "mt-2 text-white/60", form: "mt-6 grid max-w-xl gap-3", input: "w-full rounded-2xl border border-white/25 bg-white/10 px-4 py-3 outline-none placeholder:text-white/40 focus:border-[#ffb3f0]", btn: "w-fit rounded-full bg-[#ffe94a] px-8 py-3 font-bold uppercase tracking-widest text-[#3b0a52]", list: "mt-10 grid gap-5 md:grid-cols-3", item: "rounded-3xl bg-white p-6 text-[#3b0a52]", name: "font-bodoni text-lg font-black italic", text: "mt-2 text-[15px] leading-snug", meta: "mt-4 flex justify-between text-xs opacity-50", like: "font-bold" }} />
      </div></div>
      <footer className="px-6 py-6 text-center text-[10px] uppercase tracking-[0.4em] text-white/40">Petals &amp; Curls · printed on paper that has never bloomed</footer>
    </div>
  );
}
