import { useState } from "react";
import img from "../assets/tigerseye.jpg";
import { Comments } from "../components/Comments";
import { Link } from "../router";

const GEMS = [["Amethyst", "#9b6bff", "$14"], ["Rose quartz", "#ff9fc4", "$11"], ["Citrine", "#ffc83d", "$12"], ["Obsidian", "#2d2b3a", "$9"], ["Moonstone", "#bfd5ff", "$18"], ["Tiger's eye", "#c0861c", "$16"]];
const CARDS = [["The Tower", "Something you've been avoiding is going to arrive. (It was going to anyway.)"], ["The Moon", "You will feel too much on Thursday. Wear light colours."], ["Strength", "Gentleness is a decision. You've been making it daily."]];
const JARS = ["valerian root", "chamomile", "lemon balm", "willow bark", "passionflower", "lavender"];

export default function TigersEye() {
  const [open, setOpen] = useState(false);
  const [flip, setFlip] = useState<number[]>([]);
  const strands = Array.from({ length: 12 });
  return (
    <div className="bg-[#101c28] font-cinzel text-[#f1dfb4]">
      <header className="relative overflow-hidden px-6 pb-6 pt-8 text-center">
        <h1 className="inline-block px-6 py-2 text-[clamp(44px,8vw,110px)] font-extrabold tracking-[0.12em] text-[#ffd77a]" style={{ textShadow: "0 0 10px #e0a82e, 0 0 40px #e0a82e88, 0 0 80px #e0a82e55" }}>TIGER'S EYE</h1>
        <div className="mt-1 text-xs tracking-[0.5em] text-[#6fd6d0]" style={{ textShadow: "0 0 10px #6fd6d0" }}>CRYSTALS · TAROT · INCENSE · CHARMS · OPEN LATE</div>
      </header>

      <section className="relative isolate overflow-hidden">
        <img src={img} alt="storefront at night" className="h-[520px] w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101c28] via-transparent to-[#101c28]/60" />
        <div className="absolute inset-x-0 bottom-10 px-6 text-center"><p className="font-caveat text-4xl text-[#ffd77a] md:text-6xl">open late. ask nothing.</p></div>
        {[0, 1, 2].map((i) => <span key={i} className="absolute bottom-24 h-24 w-6 rounded-full bg-white/20 blur-xl" style={{ left: `${30 + i * 16}%`, animation: `smoke ${5 + i}s ease-out ${i}s infinite` }} />)}
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <h2 className="text-center text-4xl font-extrabold tracking-[0.1em]">Front of shop</h2>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-6">{GEMS.map(([n, c, p]) => <div key={n} className="group text-center"><div className="mx-auto h-24 w-24 transition group-hover:scale-110" style={{ clipPath: "polygon(50% 0, 100% 35%, 80% 100%, 20% 100%, 0 35%)", background: `linear-gradient(135deg, #fff9, ${c} 40%, #0006)`, boxShadow: `0 0 30px ${c}` }} /><div className="mt-3 text-sm">{n}</div><div className="font-caveat text-2xl text-[#ffd77a]">{p}</div></div>)}</div>
        <div className="mt-16 grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div><div className="text-xs tracking-[0.4em] text-[#6fd6d0]">three-card reading · click to turn</div><div className="mt-4 grid grid-cols-3 gap-3">{CARDS.map(([t, d], i) => <button key={t} onClick={() => setFlip(flip.includes(i) ? flip.filter((x) => x !== i) : [...flip, i])} className="relative aspect-[2/3] [perspective:800px]"><div className="absolute inset-0 transition duration-700 [transform-style:preserve-3d]" style={{ transform: flip.includes(i) ? "rotateY(180deg)" : "none" }}><div className="absolute inset-0 grid place-items-center rounded-xl border-2 border-[#e0a82e] bg-[#1b2c3d] [backface-visibility:hidden]" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #e0a82e33, transparent 60%)" }}><span className="text-4xl text-[#e0a82e]">◉</span></div><div className="absolute inset-0 flex flex-col justify-center rounded-xl bg-[#f1dfb4] p-3 text-center text-[#2a1a05] [backface-visibility:hidden] [transform:rotateY(180deg)]"><div className="text-sm font-extrabold">{t}</div><p className="mt-2 font-fraunces text-[11px] leading-snug">{d}</p></div></div></button>)}</div></div>
          <div className="rounded-3xl border border-[#e0a82e]/40 bg-[#1b2c3d] p-8 text-center"><div className="text-xs tracking-[0.4em] text-[#6fd6d0]">best seller</div><div className="mt-3 text-5xl text-[#ffd77a]">◉</div><h3 className="mt-3 text-2xl font-extrabold">Anti-Bloom Charm</h3><div className="font-caveat text-4xl text-[#ffd77a]">$19.99*</div><p className="mt-3 font-fraunces text-sm text-[#f1dfb4]/80">Guaranteed protection from unwanted blooms in a 3-metre radius. Wear it close to the heart.</p><p className="mt-4 font-fraunces text-[9px] text-[#f1dfb4]/45">*Bloom flowers leave no residue. Neither does this charm. Not a medical device.</p></div>
        </div>
      </section>

      <section className="relative bg-[#0b141d] px-6 py-20">
        <div className="mx-auto max-w-[1100px]">
          <div className="text-center"><div className="text-xs tracking-[0.5em] text-[#6fd6d0]">staff only · or not</div><h2 className="mt-3 text-4xl font-extrabold tracking-[0.1em]">The back room</h2></div>
          <div className={`relative mt-10 overflow-hidden rounded-3xl border border-[#e0a82e]/40 ${open ? "curtain-open" : ""}`}>
            <div className="grid gap-6 bg-gradient-to-b from-[#2a1d12] to-[#1a120a] p-8 md:grid-cols-[1fr_1fr] md:p-12">
              <div><div className="font-caveat text-4xl text-[#ffd77a]">the kettle is on.</div><p className="mt-3 font-fraunces text-[#f1dfb4]/80">Tea, herbal jars, a couch with a blanket. No ID, no questions. If you're having a panic or a post-bloom migraine, someone here has a remedy. <b>It will help you sleep. It will not block the Bloom</b> — only one formula does, and it needs a prescription.</p><div className="mt-5 flex flex-wrap gap-2">{JARS.map((j) => <span key={j} className="rounded-md border border-[#e0a82e]/40 bg-[#e0a82e]/10 px-3 py-1.5 font-caveat text-xl">{j}</span>)}</div></div>
              <div className="rotate-1 rounded-lg bg-[#c79b5e] p-6 font-caveat text-2xl text-[#2a1a05] shadow-xl"><div className="font-cinzel text-xs font-extrabold tracking-[0.3em]">notice board</div><ul className="mt-3 space-y-2"><li>• sympathetic doctors — ask Mara</li><li>• a bed for tonight — no ID</li><li>• night rides — see the board</li></ul><Link to="/s/quiet" className="mt-4 inline-block border-2 border-[#2a1a05] px-3 py-1 font-cinzel text-xs font-extrabold tracking-[0.2em] no-underline text-[#2a1a05]">go to the board →</Link></div>
            </div>
            <div className="curt-l pointer-events-none absolute inset-y-0 left-0 flex w-1/2 justify-around bg-gradient-to-r from-[#0b141d] to-[#0b141dcc]">{strands.map((_, i) => <div key={i} className="sway h-full w-4" style={{ animationDelay: `${i * 0.3}s`, ["--bc" as string]: ["#e0a82e", "#6fd6d0", "#d46bff"][i % 3], background: "linear-gradient(#e0a82e66,#e0a82e66) center/1px 100% no-repeat" }}><div className="bead mx-auto h-full w-3.5" style={{ WebkitMask: "radial-gradient(circle 6px at 50% 10px, #000 98%, #0000) 0 0/100% 22px repeat-y", mask: "radial-gradient(circle 6px at 50% 10px, #000 98%, #0000) 0 0/100% 22px repeat-y" }} /></div>)}</div>
            <div className="curt-r pointer-events-none absolute inset-y-0 right-0 flex w-1/2 justify-around bg-gradient-to-l from-[#0b141d] to-[#0b141dcc]">{strands.map((_, i) => <div key={i} className="sway h-full w-4" style={{ animationDelay: `${i * 0.25}s`, ["--bc" as string]: ["#6fd6d0", "#e0a82e", "#d46bff"][i % 3], background: "linear-gradient(#e0a82e66,#e0a82e66) center/1px 100% no-repeat" }}><div className="bead mx-auto h-full w-3.5" style={{ WebkitMask: "radial-gradient(circle 6px at 50% 10px, #000 98%, #0000) 0 0/100% 22px repeat-y", mask: "radial-gradient(circle 6px at 50% 10px, #000 98%, #0000) 0 0/100% 22px repeat-y" }} /></div>)}</div>
            {!open ? <button onClick={() => setOpen(true)} className="absolute inset-0 z-10 grid place-items-center"><span className="rounded-full border-2 border-[#ffd77a] bg-[#0b141d]/85 px-8 py-4 font-caveat text-3xl text-[#ffd77a] shadow-[0_0_40px_#e0a82e66] transition hover:scale-105">part the curtain</span></button> : null}
          </div>
        </div>
      </section>

      <div className="px-6 py-16"><div className="mx-auto max-w-[1000px]">
        <Comments id="tigerseye" title="Shop reviews" sub="★★★★★ from our customers. We read all of them. Some of them." namePh="Your name" textPh="Tell us about your visit…" btn="Leave review" likeIcon="✦" today="this week" seed={[
          { n: "Karen P. ★★★★★", t: "Bought the anti-bloom charm. My boss is still a Laurel. 10/10, would be anxious again.", d: "this week", l: 17 },
          { n: "Dev ★★★★★", t: "Lovely tea. The woman at the back (Mara?) told me where to sit and didn't ask a single question. I'm coming back.", d: "this week", l: 66 },
          { n: "Tourist ★★★☆☆", t: "Nice crystals. Very friendly staff. Slightly odd that no one wanted to talk about the curtain.", d: "last week", l: 8 },
        ]} cls={{ wrap: "", head: "text-4xl font-extrabold tracking-[0.1em]", sub: "mt-2 font-fraunces text-[#f1dfb4]/60", form: "mt-6 grid max-w-xl gap-3", input: "w-full rounded-xl border border-[#e0a82e]/40 bg-[#0b141d] px-4 py-3 font-fraunces outline-none focus:border-[#ffd77a]", btn: "w-fit rounded-full border border-[#ffd77a] px-8 py-2.5 text-sm tracking-[0.2em] text-[#ffd77a] hover:bg-[#ffd77a] hover:text-[#101c28]", list: "mt-10 grid gap-5 md:grid-cols-3", item: "rounded-2xl border border-[#e0a82e]/30 bg-[#1b2c3d] p-6", name: "text-sm font-extrabold tracking-wider text-[#ffd77a]", text: "mt-3 font-fraunces leading-snug", meta: "mt-4 flex justify-between font-fraunces text-xs text-[#f1dfb4]/45", like: "text-[#6fd6d0]" }} />
      </div></div>
      <footer className="border-t border-[#e0a82e]/30 px-6 py-6 text-center text-[10px] tracking-[0.4em] text-[#f1dfb4]/40">TIGER'S EYE · narrow street · open late</footer>
    </div>
  );
}
