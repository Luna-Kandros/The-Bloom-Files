import { useState } from "react";
import img from "../assets/motherroot.jpg";
import { Comments } from "../components/Comments";
import { Bloom } from "../components/Bloom";
import { GhostSlot } from "../components/Portrait";

const DAY = [
  { t: "Dawn", n: "Tea at the green door", d: "Kettles on at first light. Anyone may come in, sit and say nothing." },
  { t: "Morning", n: "Gardens & greenhouses", d: "Hands in soil. The Mother Plant is not a metaphor here." },
  { t: "Midday", n: "The shared table", d: "One long meal. Runaways sit beside elders; nobody is asked their story." },
  { t: "Dusk", n: "The circle", d: "Group emotional trance and flower-resonance. Voices low, blooms bright." },
  { t: "Night", n: "The watch", d: "Someone keeps the candle and the door. This is the oldest duty." },
];

export default function MotherRoot() {
  const [d, setD] = useState(3);
  const [candles, setCandles] = useState(41);
  const [mine, setMine] = useState(false);
  return (
    <div className="bg-[#0c2016] font-fraunces text-[#f4e3b0]">
      <div className="h-4 pat-diamonds bg-[#7a3b2b]" />
      <header className="flex flex-wrap items-center gap-6 px-6 py-5">
        <div className="flex items-center gap-3 text-2xl font-semibold"><span className="text-3xl text-[#5fc06c]">❧</span> Church of the Mother Root</div>
        <nav className="ml-auto flex gap-6 text-sm text-[#f4e3b0]/70">{["The House", "Doctrine", "Shelter", "The Kettle"].map((x) => <span key={x} className="cursor-pointer hover:text-white">{x}</span>)}</nav>
        <button className="rounded-full border border-[#f4e3b0]/50 px-5 py-2 text-sm">Find a green door</button>
      </header>

      <section className="relative isolate overflow-hidden">
        <img src={img} alt="candlelit greenhouse" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0c2016] via-[#0c2016]/50 to-[#0c2016]/20" />
        <div className="mx-auto max-w-[1300px] px-6 pb-24 pt-36 md:pt-52">
          <p className="font-caveat text-3xl text-[#f2c867]">for everyone who bloomed and had nowhere to go</p>
          <h1 className="mt-2 max-w-4xl text-[clamp(52px,9vw,140px)] font-light italic leading-[0.92]">No forms.<br /><span className="font-semibold not-italic text-[#9be08a]">Just warm kettles.</span></h1>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button onClick={() => { if (!mine) { setCandles(candles + 1); setMine(true); } }} className="flex items-center gap-3 rounded-full bg-[#f2c867] px-7 py-4 font-semibold text-[#3a2410] shadow-[0_0_40px_#f2c86766]"><span className="flicker text-xl">🕯</span>{mine ? "Your candle burns" : "Light a candle"}</button>
            <span className="font-caveat text-2xl text-[#f4e3b0]/70">{candles} lit tonight</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 py-20">
        <h2 className="text-5xl font-light italic">What we <span className="font-semibold not-italic text-[#9be08a]">believe</span></h2>
        <div className="mt-12 grid items-end gap-10 lg:grid-cols-[1fr_1.1fr]">
          <svg viewBox="0 0 400 420" className="mx-auto w-full max-w-md">
            <defs><radialGradient id="mr"><stop offset="0" stopColor="#f2c867" stopOpacity=".5" /><stop offset="1" stopColor="#f2c867" stopOpacity="0" /></radialGradient></defs>
            <circle cx="200" cy="90" r="120" fill="url(#mr)" />
            <path d="M200 340 C200 260 190 220 200 150" stroke="#8b5a3a" strokeWidth="26" fill="none" strokeLinecap="round" />
            <path d="M200 190 C150 170 120 150 100 110 M200 210 C250 190 280 160 305 120" stroke="#8b5a3a" strokeWidth="9" fill="none" strokeLinecap="round" />
            <path d="M200 340 C150 360 110 380 70 410 M200 340 C250 360 290 385 340 412 M200 340 C195 380 190 400 185 418" stroke="#8b5a3a" strokeWidth="10" fill="none" strokeLinecap="round" opacity=".8" />
          </svg>
          <div className="space-y-5">
            {[["The Roots", "The Bloom is a collective spiritual awakening — a call, not a symptom.", "#9be08a"], ["The Trunk", "It is called forth by the primordial Mother Plant, from which every flower descends.", "#f2c867"], ["The Branches", "Suppressants are spiritual poisoning. We do not judge those who take them; we only keep the door open.", "#f08fb0"]].map(([t, x, c]) => <div key={t} className="rounded-3xl border p-6" style={{ borderColor: c + "66", background: c + "10" }}><div className="font-caveat text-3xl" style={{ color: c }}>{t}</div><p className="mt-1 text-lg text-[#f4e3b0]/85">{x}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#10291c] px-6 py-20">
        <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="relative mx-auto aspect-square w-full max-w-[460px]">
            <div className="absolute inset-0 rounded-full" style={{ background: `conic-gradient(${DAY.map((_, i) => `${i === d ? "#f2c867" : "#1d4a30"} ${i * 20 + 0.6}% ${i * 20 + 19.4}%`).join(",")})` }} />
            <div className="absolute inset-[14%] rounded-full bg-[#10291c]" />
            {DAY.map((x, i) => { const a = ((i * 72 + 36 - 90) * Math.PI) / 180; return <button key={x.t} onClick={() => setD(i)} className="absolute -translate-x-1/2 -translate-y-1/2 font-caveat text-2xl" style={{ left: `${50 + Math.cos(a) * 43}%`, top: `${50 + Math.sin(a) * 43}%`, color: i === d ? "#3a2410" : "#d9e8c8" }}>{x.t}</button>; })}
            <div key={d} className="pop absolute inset-[22%] grid place-items-center text-center"><div><div className="font-caveat text-3xl text-[#f2c867]">{DAY[d].t}</div><div className="text-xl font-semibold leading-tight">{DAY[d].n}</div><p className="mt-2 text-sm text-[#f4e3b0]/70">{DAY[d].d}</p></div></div>
          </div>
          <div><h2 className="text-5xl font-light italic">A day <span className="font-semibold not-italic text-[#9be08a]">in the house</span></h2><p className="mt-5 text-lg text-[#f4e3b0]/75">Rural farmhouses with overgrown greenhouses. Urban prayer houses in rented lofts hung with tapestries, dried herbs and candles. The shape of the day is the same in both.</p><div className="mt-8 grid grid-cols-2 gap-4">{[["Rural", "Wooden farmhouses, glass houses, an orchard."], ["Urban", "Lofts, tapestries, a single stairwell."]].map(([a, b]) => <div key={a} className="pat-diamonds rounded-3xl border border-[#f4e3b0]/20 bg-[#1b3a28] p-5"><div className="font-caveat text-2xl text-[#f2c867]">{a}</div><p className="text-sm text-[#f4e3b0]/70">{b}</p></div>)}</div></div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <blockquote className="rounded-3xl border border-white/10 bg-white/5 p-8"><div className="mono-label text-[10px] text-[#ff8a8a]">what the commission says</div><p className="mt-3 text-2xl italic text-white/60">“A dangerous, manipulative sect exploiting vulnerable bloomers.”</p></blockquote>
          <blockquote className="rounded-3xl border border-[#9be08a]/40 bg-[#9be08a]/10 p-8"><div className="mono-label text-[10px] text-[#9be08a]">what a girl at the green door says</div><p className="mt-3 text-2xl italic">“They gave me soup and a blanket. Nobody asked me to believe anything.”</p></blockquote>
        </div>
        <div className="mt-10 grid max-w-md grid-cols-2 gap-4"><GhostSlot role="Elder of the house" className="rounded-3xl text-[#f4e3b0]" /><GhostSlot role="Keeper of the kettle" className="rounded-3xl text-[#f4e3b0]" /></div>
      </section>

      <div className="relative overflow-hidden bg-[#08160f] px-6 pb-16 pt-14">
        <Bloom kind="marigold" color="#f2c867" size={260} className="absolute -right-10 top-0 opacity-30" float />
        <div className="mx-auto max-w-[1300px]">
          <Comments id="motherroot" title="The prayer wall" sub="Leave a few words. They will be read aloud at the circle." namePh="First name only" textPh="A prayer, a thank-you, a name…" btn="Hang it" likeIcon="🌿" today="tonight" itemStyle={(i) => ({ transform: `rotate(${[-1.5, 1, -0.5, 2][i % 4]}deg)` })} seed={[
            { n: "Wren", t: "Please keep the green door unlocked on Thursday. Someone is coming who doesn't know where else to go.", d: "tonight", l: 24 },
            { n: "Old Mr. Hale", t: "Thank you for sitting with my granddaughter. I don't understand it. I understand soup.", d: "yesterday", l: 40 },
            { n: "Ines", t: "I took the pills for a year. I miss myself. May I come?", d: "yesterday", l: 62 },
          ]} cls={{ wrap: "", head: "text-5xl font-light italic", sub: "mt-2 text-[#f4e3b0]/60", form: "mt-6 grid max-w-xl gap-3", input: "w-full rounded-2xl border border-[#f4e3b0]/25 bg-[#10291c] px-4 py-3 outline-none focus:border-[#f2c867]", btn: "w-fit rounded-full bg-[#9be08a] px-6 py-2.5 font-semibold text-[#0c2016]", list: "mt-10 grid gap-6 md:grid-cols-3", item: "relative rounded-sm bg-[#f4e3b0] p-5 pt-8 text-[#3a2410] shadow-xl before:absolute before:left-1/2 before:top-3 before:h-3 before:w-3 before:-translate-x-1/2 before:rounded-full before:bg-[#0c2016]", name: "font-caveat text-2xl font-bold", text: "font-caveat text-xl leading-snug", meta: "mt-3 flex justify-between text-xs opacity-60", like: "font-bold" }} />
        </div>
      </div>
      <div className="h-4 pat-diamonds bg-[#7a3b2b]" />
    </div>
  );
}
