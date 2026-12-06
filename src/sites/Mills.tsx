import { Comments } from "../components/Comments";
import { GhostSlot } from "../components/Portrait";

const NOTICES = [
  ["Town Hall", "Council meets Thursday, 7 p.m. Agenda: potholes, the regatta, and 'matters of community comfort'.", "#fff3a8"],
  ["Road closure", "Lake Road closed Saturday for the students' regatta. Please plan accordingly.", "#bfe6ff"],
  ["Lost", "Grey tabby, answers to Biscuit. Last seen near the east gate. Very calm. Perhaps too calm.", "#ffd0d0"],
  ["Open late", "Hartley's Hardware, the diner and the pharmacy are open until 9 on Fridays. Students are welcome.", "#d3f5c8"],
  ["Fire safety week", "Since the fire of the 1940s we do not joke about matches.", "#ffe0b8"],
];
const RULES = ["Students from the University are welcome in our shops.", "We do not wonder about the lights over the lake.", "Please do not stare at the sky.", "Bring a coat. Bring cash. Bring no questions."];

export default function Mills() {
  return (
    <div className="bg-[#dce9f6] font-nunito text-[#17304a]">
      <header className="flex flex-wrap items-center gap-6 bg-[#17304a] px-6 py-4 text-white">
        <div className="font-merri text-xl font-black">Town of Mills Crossing</div><div className="text-xs uppercase tracking-widest text-white/50">Maine · Gateway to Miramere Lake</div>
        <nav className="ml-auto hidden gap-6 text-sm font-semibold md:flex">{["Town Hall", "Notices", "Businesses", "History", "Visitors"].map((x) => <span key={x} className="cursor-pointer hover:text-[#9fd0ff]">{x}</span>)}</nav>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-b from-[#2e5f8f] via-[#6fa0d4] to-[#c4def2] px-6 pb-40 pt-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div><div className="text-sm font-bold uppercase tracking-[0.3em] text-[#d9ecff]">Founded as a logging settlement · rebuilt after the fire</div><h1 className="mt-3 font-merri text-[clamp(44px,7vw,96px)] font-black leading-[1.02] text-white">Welcome to Mills Crossing.</h1><p className="mt-5 max-w-md text-xl text-[#eaf4ff]">A small, quiet town where pine trees press close and everyone knows their neighbour's business — most of it.</p></div>
          <div className="mx-auto w-full max-w-xs rotate-2"><div className="rounded-lg border-8 border-[#f2f6fa] bg-[#1d4a3a] p-6 text-center text-white shadow-2xl"><div className="font-merri text-sm font-bold uppercase tracking-widest">Welcome to</div><div className="font-merri text-3xl font-black">MILLS CROSSING</div><div className="mt-2 font-merri text-lg">Pop. <span className="relative inline-block"><s className="text-white/50">8,812</s><span className="absolute -right-12 -top-2 -rotate-6 font-caveat text-3xl text-[#ffe14d]">9,000</span></span></div></div><div className="mx-auto h-24 w-3 bg-[#5b4630]" /></div>
        </div>
        <svg viewBox="0 0 1200 160" className="absolute inset-x-0 bottom-0 w-full" preserveAspectRatio="none"><path d="M0 160 V100 L30 40 L60 100 L90 20 L120 100 L160 50 L200 110 L240 30 L280 110 L330 60 L370 120 L420 20 L460 120 L520 50 L560 120 L610 30 L660 110 L710 60 L760 120 L810 20 L850 110 L900 55 L950 120 L1000 25 L1040 110 L1090 60 L1140 120 L1200 40 V160Z" fill="#1d4a3a" /><path d="M0 160 V130 L50 80 L90 130 L140 70 L190 135 L250 90 L300 140 L360 80 L420 140 L490 90 L540 140 L610 80 L670 140 L740 95 L800 140 L870 85 L930 140 L1000 90 L1060 140 L1130 80 L1200 135 V160Z" fill="#12362a" /></svg>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <h2 className="font-merri text-3xl font-black">Notice board</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3 lg:grid-cols-5">{NOTICES.map(([t, d, c], i) => <div key={t} className="relative p-5 pt-8 shadow-lg" style={{ background: c, transform: `rotate(${[-2, 1.5, -1, 2, -1.5][i]}deg)` }}><i className="absolute left-1/2 top-3 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#d3202e] shadow" /><div className="font-merri text-lg font-black">{t}</div><p className="mt-2 text-sm leading-snug">{d}</p></div>)}</div>
      </section>

      <section className="bg-[#17304a] px-6 py-16 text-white">
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1fr_1.2fr]"><div><div className="text-sm font-bold uppercase tracking-[0.3em] text-[#9fd0ff]">Visitors, please note</div><h2 className="mt-2 font-merri text-4xl font-black leading-tight">A few words of local courtesy.</h2></div><ol className="space-y-4">{RULES.map((r, i) => <li key={r} className="flex gap-5 border-b border-white/15 pb-4"><span className="font-merri text-3xl font-black text-[#9fd0ff]">{i + 1}</span><span className="text-xl">{r}</span></li>)}</ol></div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <h2 className="font-merri text-3xl font-black">How we got here</h2>
        <div className="relative mt-10 grid gap-6 md:grid-cols-4"><div className="absolute left-0 right-0 top-4 hidden h-1 bg-[#17304a]/20 md:block" />{[["Logging era", "A settlement along the river."], ["1940s", "The fire. We rebuilt it ourselves."], ["1985", "The University arrives."], ["Today", "The University pays our bills. We are grateful. We do not ask."]].map(([a, b]) => <div key={a} className="relative pt-10"><i className="absolute left-0 top-1.5 h-5 w-5 rounded-full border-4 border-[#17304a] bg-[#dce9f6]" /><div className="font-merri text-xl font-black">{a}</div><p className="mt-1 text-[#17304a]/75">{b}</p></div>)}</div>
        <div className="mt-14 grid max-w-xl grid-cols-3 gap-4"><GhostSlot role="Mayor" className="rounded-xl text-[#17304a]" /><GhostSlot role="Diner owner" className="rounded-xl text-[#17304a]" /><GhostSlot role="Deputy" className="rounded-xl text-[#17304a]" /></div>
      </section>

      <div className="bg-[#f2f6fa] px-6 py-16">
        <div className="mx-auto max-w-[900px]">
          <Comments id="mills" title="Letters to the editor" sub="The Mills Crossing Courier prints letters of up to 150 words. Please be civil, and please be brief." namePh="Your name & street" textPh="Dear Editor…" btn="Send letter" likeIcon="Agree" today="this week" seed={[
            { n: "Mrs. Hartley, Pine St.", t: "Dear Editor, I see no reason to discuss the students. They are polite, they buy flour, and they tip. I will not be discussing the matter further.", d: "this week", l: 71 },
            { n: "A concerned resident", t: "Last night there was a light over the lake the colour of a peony. I only mention it in case anyone else did not see it either.", d: "this week", l: 34 },
            { n: "Walt, Lake Rd.", t: "Dear Editor, if the University leaves, so do we. That is all I have to say about that.", d: "last week", l: 120 },
          ]} cls={{ wrap: "", head: "font-merri text-3xl font-black", sub: "mt-2 text-[#17304a]/65", form: "mt-5 grid gap-3", input: "w-full rounded border border-[#17304a]/30 bg-white px-3 py-2.5 outline-none focus:border-[#2e5f8f]", btn: "w-fit rounded bg-[#2e5f8f] px-6 py-2.5 font-bold text-white", list: "mt-8 space-y-6", item: "border-l-4 border-[#2e5f8f] bg-white p-6 shadow", name: "font-merri text-sm font-black uppercase tracking-wider text-[#2e5f8f]", text: "mt-2 font-merri text-lg leading-relaxed", meta: "mt-3 flex justify-between text-xs text-[#17304a]/50", like: "font-bold" }} />
        </div>
      </div>
      <footer className="bg-[#12362a] px-6 py-6 text-center text-xs text-white/60">Town of Mills Crossing · Office hours Mon–Thu 9–4 · Please knock</footer>
    </div>
  );
}
