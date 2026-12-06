import { useState } from "react";
import { Comments } from "../components/Comments";
import { Bloom } from "../components/Bloom";
import { SeedAd } from "../components/Ads";
import { GhostSlot } from "../components/Portrait";

const TIERS = [
  [0, "The Garden", "Sit among the orchids for an afternoon. Tea is always poured.", ["Open garden", "Tea service"]],
  [500, "Three Quiet Days", "A shared room, guided stillness, three evenings by the water.", ["Shared room", "Guided stillness", "Evening circle"]],
  [3000, "The Private Suite", "Your own suite and your own host. Breakfast on the terrace, silence on request.", ["Private suite", "Personal host", "Warm baths", "Unhurried schedule"]],
  [15000, "The Private Wing", "A wing of the house, closed to other guests. Staff do not take notes.", ["Private wing", "Discretion, absolute", "Off-record care", "Staff do not take notes"]],
] as const;

export default function Seraphina() {
  const [amt, setAmt] = useState(1200);
  const tier = [...TIERS].reverse().find((t) => amt >= t[0]) ?? TIERS[0];
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#2a1230] via-[#3a1d33] to-[#26122b] font-jost text-[#f2c9b8]">
      <Bloom kind="orchid" color="#e8a2b0" size={520} float className="absolute -right-32 top-10 opacity-40" />
      <Bloom kind="rose" color="#d9b36a" size={260} float className="absolute -left-16 top-[60%] opacity-30" style={{ animationDelay: "-4s" }} />
      <header className="relative flex items-center justify-between px-8 py-8">
        <nav className="hidden gap-8 text-xs uppercase tracking-[0.35em] text-[#f2c9b8]/70 md:flex"><span>The House</span><span>Retreats</span></nav>
        <div className="text-center"><div className="font-cormorant text-4xl font-light tracking-[0.5em]">SERAPHINA</div><div className="text-[10px] uppercase tracking-[0.5em] text-[#e8a2b0]">private retreats</div></div>
        <nav className="hidden gap-8 text-xs uppercase tracking-[0.35em] text-[#f2c9b8]/70 md:flex"><span>Boutique</span><span>Enquire</span></nav>
      </header>

      <section className="relative mx-auto max-w-6xl px-8 pb-28 pt-24 text-center">
        <h1 className="font-cormorant text-[clamp(56px,10vw,150px)] font-light italic leading-[0.92]">Rest is a door<br />that is <span className="text-[#e8a2b0]">always open.</span></h1>
        <p className="mx-auto mt-10 max-w-lg text-lg font-light leading-relaxed text-[#f2c9b8]/75">For the tired. For those who feel too much, and have been told to feel less. Come as you are. The contribution is, of course, negotiable.</p>
      </section>

      <section className="relative mx-auto max-w-5xl px-8 py-16">
        <div className="rounded-[2.5rem] border border-[#e8a2b0]/30 bg-[#1f0e24]/60 p-8 backdrop-blur-sm md:p-14">
          <div className="text-center text-[11px] uppercase tracking-[0.45em] text-[#e8a2b0]">Your contribution</div>
          <div className="mt-4 text-center font-cormorant text-[clamp(60px,10vw,120px)] font-light leading-none">${amt.toLocaleString("en-US")}</div>
          <input type="range" min={0} max={50000} step={100} value={amt} onChange={(e) => setAmt(+e.target.value)} className="mt-8 w-full text-[#e8a2b0]" />
          <div className="mt-2 flex justify-between text-[10px] uppercase tracking-[0.3em] text-[#f2c9b8]/50"><span>whatever you can</span><span>whatever you wish</span></div>
          <div key={tier[1]} className="pop mt-10 grid gap-8 border-t border-[#e8a2b0]/20 pt-10 md:grid-cols-[1.2fr_1fr]">
            <div><div className="font-cormorant text-5xl font-light italic">{tier[1]}</div><p className="mt-3 text-lg font-light text-[#f2c9b8]/80">{tier[2]}</p></div>
            <ul className="space-y-2 text-sm uppercase tracking-[0.2em]">{tier[3].map((x) => <li key={x} className="flex items-center gap-3"><span className="text-[#d9b36a]">✦</span>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="relative mx-auto grid max-w-6xl gap-px px-8 py-16 md:grid-cols-3">
        {[["Silence", "Rooms without clocks."], ["Warmth", "Baths drawn before you ask."], ["Stillness", "Guided, never required."], ["Hours", "Always. Day or night."], ["Discretion", "No ledger. No lists."], ["Lightness", "Most guests describe it. We cannot explain it."]].map(([a, b]) => <div key={a} className="border border-[#e8a2b0]/20 p-8"><div className="font-cormorant text-3xl italic">{a}</div><p className="mt-2 text-sm font-light text-[#f2c9b8]/65">{b}</p></div>)}
      </section>

      <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-8 py-20 md:grid-cols-[320px_1fr_1fr]">
        <GhostSlot role="Your host" className="m-leaf text-[#f2c9b8]" />
        <div><div className="text-[11px] uppercase tracking-[0.4em] text-[#e8a2b0]">The host</div><p className="mt-4 font-cormorant text-3xl font-light italic leading-snug">“You do not have to say what it was. Only that you are tired.”</p><p className="mt-4 text-sm font-light text-[#f2c9b8]/65">Guests often leave lighter than they arrived. Some return. Some stay.</p></div>
        <SeedAd />
      </section>

      <div className="relative bg-[#1a0b1f] px-8 py-20">
        <div className="mx-auto max-w-5xl">
          <Comments id="seraphina" title="The guest book" sub="A few words for the next guest. Names are optional; so is everything." namePh="Your name, or a flower" textPh="Leave a note for the house…" btn="Sign the book" likeIcon="✦" today="this season" seed={[
            { n: "A guest in the Private Wing", t: "I don't remember paying. I remember being told it didn't matter. I remember the baths.", d: "autumn", l: 14 },
            { n: "Lena", t: "Three quiet days. I slept better than I have since the clip. I think I'm coming back for the whole summer.", d: "autumn", l: 33 },
            { n: "A friend of a guest", t: "She's been 'resting' for four months. Her phone is off. She says she is happier. I would like to visit.", d: "winter", l: 9 },
          ]} cls={{ wrap: "", head: "font-cormorant text-5xl font-light italic", sub: "mt-2 text-sm font-light text-[#f2c9b8]/55", form: "mt-6 grid max-w-xl gap-3", input: "w-full border-b border-[#e8a2b0]/40 bg-transparent px-1 py-3 outline-none placeholder:text-[#f2c9b8]/35 focus:border-[#e8a2b0]", btn: "w-fit rounded-full border border-[#e8a2b0] px-8 py-2.5 text-xs uppercase tracking-[0.3em] hover:bg-[#e8a2b0] hover:text-[#26122b]", list: "mt-12 grid gap-6 md:grid-cols-3", item: "border-t border-[#e8a2b0]/30 pt-5", name: "text-[11px] uppercase tracking-[0.3em] text-[#e8a2b0]", text: "mt-3 font-cormorant text-xl font-light italic leading-snug", meta: "mt-3 flex justify-between text-[10px] uppercase tracking-[0.25em] text-[#f2c9b8]/40", like: "hover:text-[#e8a2b0]" }} />
        </div>
      </div>
      <footer className="px-8 py-8 text-center text-[10px] uppercase tracking-[0.4em] text-[#f2c9b8]/35">Seraphina · by invitation and by need</footer>
    </div>
  );
}
