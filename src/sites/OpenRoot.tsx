import { useState } from "react";
import img from "../assets/openroot.jpg";
import { Comments } from "../components/Comments";
import { Portrait, GhostSlot } from "../components/Portrait";
import { peopleOf } from "../data/people";

const ROOMS = [
  { id: "group", n: "The Group Room", f: "Ground floor", span: "col-span-2", d: "Soundproofed, with a ring of soft armchairs. Group therapy, trigger-control training, and the occasional bloom that nobody films." },
  { id: "lib", n: "Library", f: "Ground floor", span: "", d: "Bookshelves, reading lamps, and a shelf of floriography that people argue with." },
  { id: "kitchen", n: "Kitchen", f: "Ground floor", span: "", d: "The kettle is never cold. Dinner is at seven. Nobody asks you to explain yourself with your mouth full." },
  { id: "rooms", n: "Shelter Rooms", f: "Upstairs", span: "col-span-2", d: "Beds for gifted youth whose families turned them out. No forms the first night, and only a few the second." },
  { id: "quiet", n: "The Quiet Room", f: "Upstairs", span: "", d: "A chair, a window, and a door that locks from the inside. For after." },
  { id: "garden", n: "Back Garden", f: "Outside", span: "", d: "Potted plants, a bench, and a view of the wall. The pickets stay on the front steps." },
];
const WEEKS = [["1", "Notice", "What does it feel like before it happens?"], ["2", "Name", "Give the feeling a word. Not a diagnosis."], ["3", "Slow", "Breathing, counting, the long exhale."], ["4", "Ground", "Hands, feet, floor. Come back to the room."], ["5", "Practice", "Trigger safely, in a circle of friends."], ["6", "Share", "Teach someone one thing you learned."]];

export default function OpenRoot() {
  const [r, setR] = useState("group");
  const room = ROOMS.find((x) => x.id === r)!;
  const ppl = peopleOf("openroot");
  const colors = ["#f0a23e", "#e8714a", "#9bcf8e", "#f5d58a", "#d98fa0"];
  return (
    <div className="bg-[#2a1a16] font-nunito text-[#f6e7d3]">
      <div className="bg-[#f0a23e] px-4 py-2 text-center text-sm font-bold text-[#2b1608]">We are open today, as always. Please ignore the people outside.</div>
      <header className="flex flex-wrap items-center gap-6 px-6 py-5">
        <div className="flex items-center gap-3 font-fraunces text-2xl font-semibold"><span className="text-3xl text-[#f0a23e]">❦</span> Open Root</div>
        <nav className="ml-auto flex gap-6 text-sm font-semibold text-[#f6e7d3]/70">{["Programs", "The House", "Shelter", "Research", "Visit"].map((x) => <span key={x} className="cursor-pointer hover:text-[#f0a23e]">{x}</span>)}</nav>
        <button className="rounded-full bg-[#f0a23e] px-6 py-2.5 text-sm font-extrabold text-[#2b1608]">Drop in</button>
      </header>

      <section className="mx-auto grid max-w-[1300px] items-center gap-10 px-6 py-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="font-caveat text-3xl text-[#f0a23e]">center for crisis, community & control</p>
          <h1 className="mt-2 font-fraunces text-[clamp(52px,8vw,120px)] font-semibold leading-[0.95] tracking-tight">Nobody here is a <span className="italic text-[#f0a23e]">case number.</span></h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#f6e7d3]/75">We think the Bloom can be understood, practised and lived with — through conversation, cognitive-behavioural work and a very good kettle — not only through lifelong medication.</p>
          <div className="mt-8 flex gap-3"><button className="rounded-full bg-[#f6e7d3] px-7 py-3.5 font-extrabold text-[#2a1a16]">Join a circle</button><button className="rounded-full border-2 border-[#f6e7d3]/40 px-7 py-3.5 font-extrabold">I need a bed tonight</button></div>
        </div>
        <div className="relative">
          <img src={img} alt="The Open Root living room" className="m-arch h-[540px] w-full object-cover shadow-2xl" />
          <div className="absolute -left-6 bottom-12 rotate-[-5deg] bg-[#f5d58a] p-4 font-caveat text-2xl text-[#4a2c10] shadow-xl">tea's on.<br />soup at 7 ♡</div>
          <div className="absolute -right-3 top-6 grid h-24 w-24 rotate-12 place-items-center rounded-full bg-[#e8714a] text-center font-caveat text-xl leading-tight text-white shadow-xl">est.<br />2009</div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 py-16">
        <h2 className="font-fraunces text-4xl font-semibold">Walk through <span className="italic text-[#f0a23e]">the house</span></h2>
        <p className="mt-2 text-[#f6e7d3]/60">A rented brick townhouse. Click a room.</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="grid grid-cols-4 gap-3 rounded-[2rem] border-4 border-[#f6e7d3]/20 bg-[#3a2520] p-4" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,.03) 0 2px, transparent 2px 46px)" }}>
            {ROOMS.map((x, i) => <button key={x.id} onClick={() => setR(x.id)} className={`${x.span} min-h-[96px] rounded-2xl p-4 text-left transition ${r === x.id ? "scale-[1.03] text-[#2b1608] shadow-xl" : "bg-[#4a2f28] text-[#f6e7d3]/80 hover:bg-[#573830]"}`} style={r === x.id ? { background: colors[i % 5] } : undefined}><div className="text-[10px] font-extrabold uppercase tracking-widest opacity-60">{x.f}</div><div className="mt-1 font-fraunces text-lg font-semibold leading-tight">{x.n}</div></button>)}
          </div>
          <div key={room.id} className="pop rounded-[2rem] bg-[#f6e7d3] p-8 text-[#2a1a16]"><div className="font-caveat text-2xl text-[#c0522b]">{room.f}</div><h3 className="font-fraunces text-3xl font-semibold">{room.n}</h3><p className="mt-3 text-lg leading-relaxed">{room.d}</p></div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1300px]">
          <h2 className="font-fraunces text-4xl font-semibold">Six weeks of <span className="italic text-[#f0a23e]">learning to hold it</span></h2>
          <div className="relative mt-12 grid gap-4 md:grid-cols-6">
            <svg className="absolute inset-x-0 top-6 hidden h-8 w-full md:block" viewBox="0 0 600 30" preserveAspectRatio="none"><path d="M0 15 Q 50 0 100 15 T 200 15 T 300 15 T 400 15 T 500 15 T 600 15" fill="none" stroke="#f0a23e" strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" /></svg>
            {WEEKS.map(([n, t, d], i) => <div key={n} className="relative"><div className="relative z-10 mb-3 grid h-12 w-12 place-items-center rounded-full text-xl text-[#2b1608]" style={{ background: colors[i % 5] }}>{["·", "❧", "❦", "✿", "❀", "✾"][i]}</div><div className="font-caveat text-2xl text-[#f0a23e]">week {n}</div><div className="font-fraunces text-xl font-semibold">{t}</div><p className="mt-1 text-sm text-[#f6e7d3]/60">{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 py-16">
        <h2 className="font-fraunces text-4xl font-semibold">The people <span className="italic text-[#f0a23e]">who open the door</span></h2>
        <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          {ppl.map((p) => <div key={p.slug} className="rounded-[2rem] bg-[#3a2520] p-3"><Portrait p={p} tone="#f0a23e" className="rounded-[1.5rem]" /><div className="p-3"><div className="font-fraunces text-xl font-semibold">{p.name}</div><div className="text-sm text-[#f6e7d3]/60">{p.role}</div></div></div>)}
          <GhostSlot role="Group facilitator" className="rounded-[2rem] text-[#f6e7d3]" />
          <GhostSlot role="Volunteer" className="rounded-[2rem] text-[#f6e7d3]" />
        </div>
        <p className="mt-6 max-w-2xl text-[#f6e7d3]/60">Elodie's compatibility research — which flowers steady one another, and which strike sparks — is dismissed by strict neurobiologists as “petal astrology”. People keep asking for the quiz anyway.</p>
      </section>

      <div className="bg-[#1f120f] px-6 py-16">
        <div className="mx-auto max-w-[1300px]">
          <Comments id="openroot" title="The community board" sub="Pin a note. Be kind. First names only." namePh="Your name (or a nickname)" textPh="Pin your note…" btn="Pin it" likeIcon="♡" today="just now" itemStyle={(i) => ({ background: colors[i % 5], transform: `rotate(${[-2, 1.5, -1, 2.5, -1.5][i % 5]}deg)` })} seed={[
            { n: "Jo", t: "Week 3 was the first time I didn't bloom in the shower. I cried anyway. Soup was great.", d: "Tue", l: 12 },
            { n: "Theo (17)", t: "Thanks for the bed. I still don't know what to say to my mom. Roman said we'll practise it Thursday.", d: "Mon", l: 31 },
            { n: "A neighbour", t: "To the people on the steps: I live across the street. Please go home. These are children.", d: "Mon", l: 54 },
            { n: "Priya", t: "Does anyone want to pair up for the circle on Saturday? I'm a Marigold. Be warned.", d: "Sun", l: 6 },
          ]} cls={{ wrap: "", head: "font-fraunces text-4xl font-semibold", sub: "mt-2 text-[#f6e7d3]/60", form: "mt-6 grid max-w-xl gap-3", input: "w-full rounded-2xl border-2 border-[#f6e7d3]/20 bg-[#2a1a16] px-4 py-3 outline-none focus:border-[#f0a23e]", btn: "w-fit rounded-full bg-[#f0a23e] px-6 py-2.5 font-extrabold text-[#2b1608]", list: "mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4", item: "p-5 pb-4 text-[#3a2410] shadow-xl", name: "font-caveat text-2xl font-bold", text: "mt-1 font-caveat text-xl leading-snug", meta: "mt-3 flex justify-between text-xs opacity-60", like: "font-bold" }} />
        </div>
      </div>
      <footer className="px-6 py-8 text-center text-sm text-[#f6e7d3]/45">Open Root Center · independent academic & crisis institute · all rooms are soundproofed</footer>
    </div>
  );
}
