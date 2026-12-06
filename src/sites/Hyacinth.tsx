import { useState } from "react";
import { Comments } from "../components/Comments";
import { Bloom } from "../components/Bloom";
import { GhostSlot } from "../components/Portrait";

const CASES = [
  { no: "12-CV-0447", t: "Class action: dismissal on suspicion of blooming", st: 1, tag: "Workplace" },
  { no: "12-CV-0512", t: "Expulsion after a school bloom incident", st: 2, tag: "Education" },
  { no: "12-CV-0561", t: "Contract clause: blockers mandatory on duty", st: 0, tag: "Contracts" },
  { no: "AM-0033", t: "Amicus brief opposing public registry proposals", st: 1, tag: "Registry" },
];
const STEPS = ["Filed", "Hearing", "Ruling"];
const RIGHTS = [
  ["Can my employer demand that I take blockers?", "There is no statute either way. That is exactly why we are in court. Document the request, do not agree in writing, and call us."],
  ["Can my school tell my parents I should medicate?", "Schools notify parents. They may not force medical intervention. The protocol says so — keep a copy."],
  ["Can my coworker film me when I bloom?", "Filming a person in distress is not a legal grey area in most places. We keep a template letter."],
  ["Can a contract ban me from blooming?", "Lawyers now put anti-Bloom clauses into NDAs and prenups. Do not sign anything you cannot explain to a judge."],
];
const EMP = [["Regional hospital network", "safe"], ["Hospitality group", "safe"], ["Mid-size law firm", "mixed"], ["Logistics operator", "avoid"], ["Public-relations agencies", "safe"], ["Municipal contractor", "mixed"]];
const BADGE: Record<string, string> = { safe: "bg-[#8ef0b0] text-[#07331a]", mixed: "bg-[#ffe14d] text-[#3a3000]", avoid: "bg-[#ff6b6b] text-[#3a0505]" };

export default function Hyacinth() {
  const [r, setR] = useState(0);
  return (
    <div className="bg-[#170b36] font-archivo text-white">
      <header className="flex flex-wrap items-center gap-6 bg-[#170b36] px-6 py-4">
        <div className="flex items-center gap-2"><Bloom kind="hyacinth" color="#c8a8ff" size={44} /><span className="text-xl font-black tracking-tight">HYACINTH<span className="text-[#c8a8ff]">LEAGUE</span></span></div>
        <nav className="ml-auto hidden gap-6 text-sm font-semibold text-white/75 md:flex">{["Cases", "Know your rights", "Employers", "Join"].map((x) => <span key={x} className="cursor-pointer hover:text-white">{x}</span>)}</nav>
        <button className="rounded-md bg-[#ffe14d] px-5 py-2.5 text-sm font-black uppercase text-[#2a1650]">Report discrimination</button>
      </header>

      <section className="relative overflow-hidden bg-[#5a2bc0] px-6 py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(-45deg, #ffffff22 0 2px, transparent 2px 22px)" }} />
        <div className="relative mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="inline-block bg-white px-3 py-1 text-xs font-black uppercase tracking-[0.25em] text-[#5a2bc0]">The largest legal movement of the Rift</div>
            <h1 className="mt-5 text-[clamp(56px,10vw,150px)] font-black uppercase leading-[0.84] tracking-tighter">Equal<br />under<br />the <span className="bg-[#ffe14d] px-3 text-[#2a1650]">law.</span></h1>
            <p className="mt-8 max-w-xl text-xl font-semibold leading-snug text-white/90">Full legal equality. No forced medicalization. No public registry. We take the cases nobody wants and write the precedents nobody has.</p>
          </div>
          <div className="relative mx-auto h-[360px] w-[280px]">
            {[0, 1, 2].map((i) => <div key={i} className="absolute inset-0 rounded-md border-4 border-[#2a1650] bg-[#f4f0ff] shadow-2xl" style={{ transform: `rotate(${(i - 1) * 7}deg) translateY(${i * -8}px)` }} />)}
            <div className="absolute inset-0 rotate-[3deg] rounded-md border-4 border-[#2a1650] bg-[#f4f0ff] p-5 text-[#2a1650]"><div className="text-[10px] font-black uppercase tracking-widest text-[#5a2bc0]">Binder</div><div className="mt-1 text-4xl font-black leading-none">12-0447</div><div className="my-4 h-px bg-[#2a1650]/30" />{["Complaint", "Exhibits A–F", "Witness list", "Motion to compel"].map((x) => <div key={x} className="border-b border-[#2a1650]/15 py-2 text-sm font-bold">{x}</div>)}<div className="absolute bottom-4 right-4 -rotate-12 border-[3px] border-[#e0243a] px-2 py-1 text-xl font-black uppercase text-[#e0243a]">Pending</div></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 py-20">
        <h2 className="text-5xl font-black uppercase tracking-tight">The docket</h2>
        <p className="mt-2 text-white/60">Active matters. Names withheld for the protection of clients.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {CASES.map((c) => <article key={c.no} className="rounded-md bg-[#f4f0ff] p-6 text-[#2a1650]"><div className="flex justify-between text-xs font-black uppercase tracking-widest"><span className="text-[#5a2bc0]">{c.tag}</span><span className="font-mono2 font-medium opacity-60">No. {c.no}</span></div><h3 className="mt-3 text-2xl font-black leading-tight">{c.t}</h3><div className="mt-6 flex items-center">{STEPS.map((s, i) => <div key={s} className="flex flex-1 items-center"><div className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-black ${i <= c.st ? "bg-[#5a2bc0] text-white" : "bg-[#2a1650]/15"}`}>{i + 1}</div><span className={`ml-2 text-xs font-bold ${i <= c.st ? "" : "opacity-40"}`}>{s}</span>{i < 2 ? <div className={`mx-3 h-0.5 flex-1 ${i < c.st ? "bg-[#5a2bc0]" : "bg-[#2a1650]/15"}`} /> : null}</div>)}</div></article>)}
        </div>
      </section>

      <section className="bg-[#2a1650] px-6 py-20">
        <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div><h2 className="text-5xl font-black uppercase leading-[0.95] tracking-tight">Know your <span className="text-[#ffe14d]">rights.</span></h2><p className="mt-4 text-white/70">The honest answer is often “nobody knows yet”. We are working on that.</p><div className="mt-8 space-y-2">{RIGHTS.map(([q], i) => <button key={q} onClick={() => setR(i)} className={`block w-full rounded-md border-2 px-4 py-3 text-left text-sm font-bold transition ${r === i ? "border-[#ffe14d] bg-[#ffe14d] text-[#2a1650]" : "border-white/20 hover:border-white/60"}`}>{q}</button>)}</div></div>
          <div key={r} className="pop relative rounded-md bg-[#f4f0ff] p-10 text-[#2a1650]"><div className="text-[110px] font-black leading-none text-[#5a2bc0]/20">?</div><p className="-mt-14 text-2xl font-bold leading-snug">{RIGHTS[r][1]}</p><div className="mt-6 text-xs font-black uppercase tracking-widest text-[#5a2bc0]">Not legal advice — call the hotline</div></div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 py-20">
        <h2 className="text-5xl font-black uppercase tracking-tight">Safe employer directory</h2>
        <div className="mt-8 grid gap-3 md:grid-cols-3">{EMP.map(([n, b]) => <div key={n} className="flex items-center justify-between rounded-md border-2 border-white/15 p-5"><span className="font-bold">{n}</span><span className={`rounded px-2 py-1 text-[11px] font-black uppercase tracking-wider ${BADGE[b]}`}>{b}</span></div>)}</div>
        <div className="mt-12 grid max-w-xl grid-cols-2 gap-5"><GhostSlot role="Lead counsel" className="rounded-md text-white" /><GhostSlot role="Spokesperson" className="rounded-md text-white" /></div>
      </section>

      <div className="bg-[#f4f0ff] px-6 py-20 text-[#2a1650]">
        <div className="mx-auto max-w-[1300px]">
          <Comments id="hyacinth" title="Supporter notes" sub="Short, true and signed. Your message may be read at a hearing." namePh="Name (or initials)" textPh="Why you stand with the League…" btn="Add my voice" likeIcon="✊" today="today" seed={[
            { n: "R.S., nurse", t: "They let me go for 'cultural fit' after a clip went around. Thank you for returning my call on a Sunday.", d: "2 days ago", l: 133 },
            { n: "Parent of a 16-year-old", t: "The school handled it exactly as the protocol says. Nobody forced anything. This is what the League fought for.", d: "this week", l: 58 },
            { n: "Anon", t: "Signed the clause. Then I read your template. Please tell me it's not too late.", d: "this week", l: 21 },
          ]} cls={{ wrap: "", head: "text-5xl font-black uppercase tracking-tight", sub: "mt-2 text-[#2a1650]/65", form: "mt-6 grid max-w-xl gap-3", input: "w-full rounded-md border-2 border-[#2a1650]/25 bg-white px-4 py-3 outline-none focus:border-[#5a2bc0]", btn: "w-fit rounded-md bg-[#5a2bc0] px-6 py-3 text-sm font-black uppercase text-white", list: "mt-8 grid gap-4 md:grid-cols-3", item: "border-l-[6px] border-[#5a2bc0] bg-white p-5 shadow", name: "text-xs font-black uppercase tracking-widest text-[#5a2bc0]", text: "mt-2 font-source text-lg leading-snug", meta: "mt-4 flex justify-between text-xs opacity-60", like: "font-bold" }} />
        </div>
      </div>
      <footer className="bg-[#170b36] px-6 py-6 text-center text-xs text-white/40">The Hyacinth Civil Rights League · a 501(c)(3) · donations fund litigation</footer>
    </div>
  );
}
