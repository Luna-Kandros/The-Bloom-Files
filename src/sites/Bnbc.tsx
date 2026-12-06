import { useState } from "react";
import { Comments } from "../components/Comments";
import { Portrait, GhostSlot } from "../components/Portrait";
import { PEOPLE } from "../data/people";

const ROOMS = [["1B", "Workplace dispute · mediation", "In session"], ["2C", "Household dispute · mediation", "Free"], ["3A", "Incident review · closed", "In session"], ["3C", "Interview room", "Cleaning"], ["4A", "Large conference (cramped)", "Free"]];
const CHIP: Record<string, string> = { "In session": "bg-[#ffe9a3] text-[#4a3a00]", Free: "bg-[#c9efc9] text-[#14401a]", Cleaning: "bg-[#d5dbe3] text-[#2a3440]" };

export default function Bnbc() {
  const [pencil, setPencil] = useState(true);
  const [done, setDone] = useState<string | null>(null);
  const [type, setType] = useState("Workplace dispute");
  const kogan = PEOPLE.find((p) => p.slug === "alexander-kogan")!;
  return (
    <div className="bg-[#dfe5dc] font-public text-[#1b2a3a]">
      <div className="flex items-center gap-2 bg-[#1b2a3a] px-4 py-1.5 text-[11px] text-white/80"><span className="grid h-3 w-5 place-items-center bg-[#b8b04f] text-[8px] text-[#1b2a3a]">▮▮</span>An official website of the United States government</div>
      <header className="flex flex-wrap items-center gap-5 border-b-4 border-[#b8b04f] bg-white px-6 py-4">
        <div className="grid h-14 w-14 place-items-center rounded-full border-4 border-[#1b2a3a] bg-[#b8b04f] font-source text-3xl font-bold">§</div>
        <div><div className="text-lg font-extrabold leading-tight">Commission on Neurosafety and Bioethics</div><div className="font-mono2 text-[11px] uppercase tracking-widest text-[#1b2a3a]/60">BNBC · interagency body</div></div>
        <nav className="ml-auto hidden gap-6 text-sm font-semibold md:flex">{["Mediation", "Rulemaking", "Reports", "FOIA", "Contact"].map((x) => <span key={x} className="cursor-pointer hover:underline">{x}</span>)}</nav>
      </header>

      <section className="bg-[#1b2a3a] px-6 py-14 text-white">
        <div className="mx-auto max-w-[1100px]"><div className="font-mono2 text-[11px] uppercase tracking-[0.3em] text-[#b8b04f]">Mandate</div><h1 className="mt-3 max-w-3xl font-source text-[clamp(32px,5vw,64px)] font-semibold leading-tight">Balancing public safety and civil liberties while the law is still being written.</h1><div className="mt-8 flex max-w-xl overflow-hidden rounded bg-white"><input placeholder="Search the docket, rules and reports…" className="flex-1 px-4 py-3 text-[#1b2a3a] outline-none" /><button className="bg-[#b8b04f] px-6 font-bold text-[#1b2a3a]">Search</button></div></div>
      </section>

      <section className="mx-auto grid max-w-[1100px] gap-6 px-6 py-14 md:grid-cols-3">
        {[["Investigate", "Crimes or accidents involving mental influence."], ["Mediate", "Disputes in workplaces, schools and households."], ["Advise", "Lawmakers on occupational limits in courts, police and government."]].map(([t, d], i) => <div key={t} className="rounded border border-[#1b2a3a]/20 bg-white p-6"><div className="font-mono2 text-xs text-[#b8b04f]">0{i + 1}</div><div className="mt-1 text-xl font-bold">{t}</div><p className="mt-2 text-sm text-[#1b2a3a]/70">{d}</p></div>)}
      </section>

      <section className="mx-auto max-w-[1100px] px-6 pb-14">
        <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-source text-3xl font-semibold">Proposed rule — open for public comment</h2><label className="flex cursor-pointer items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={pencil} onChange={() => setPencil(!pencil)} />Show pencil edits (Rev. 3 → Rev. 4)</label></div>
        <div className="paper-lines relative mt-5 rounded border border-[#1b2a3a]/20 bg-white p-8 font-source text-xl leading-[28px]">
          <div className="mb-3 font-mono2 text-[11px] uppercase tracking-widest text-[#1b2a3a]/50">Docket BNBC-2012-0007 · Draft · Not final</div>
          <b>§ 4(a)</b> Persons{" "}
          {pencil ? (<><del className="text-[#1b2a3a]/50 decoration-[#c0342b]">known to carry a gift of mental influence</del> <ins className="font-caveat text-2xl text-[#2a5db0] no-underline">with a documented gift of mental influence</ins></>) : "with a documented gift of mental influence"}{" "}shall not{" "}
          {pencil ? (<><del className="text-[#1b2a3a]/50 decoration-[#c0342b]">serve</del> <ins className="font-caveat text-2xl text-[#2a5db0] no-underline">be assigned</ins></>) : "be assigned"}{" "}as{" "}
          {pencil ? (<><del className="text-[#1b2a3a]/50 decoration-[#c0342b]">jurors in any proceeding</del> <ins className="font-caveat text-2xl text-[#2a5db0] no-underline">presiding officers where the gift is material</ins></>) : "presiding officers where the gift is material"}.
          {pencil ? <span className="absolute right-6 top-14 -rotate-6 font-caveat text-2xl text-[#c0342b]">too broad? — A.K.</span> : null}
        </div>
        <p className="mt-3 text-sm text-[#1b2a3a]/60">A rule that cannot be erased will be broken the first time it is wrong. Rev. 3 is superseded; do not cite it.</p>
      </section>

      <section className="mx-auto grid max-w-[1100px] gap-8 px-6 pb-14 lg:grid-cols-2">
        <div className="rounded border border-[#1b2a3a]/20 bg-white p-6">
          <h3 className="text-xl font-extrabold">Report an incident</h3>
          {done ? <div className="mt-4 rounded bg-[#c9efc9] p-5 text-sm"><b>Received.</b> Reference <span className="font-mono2">{done}</span>. A mediator will be in touch. Please do not confront the other party.</div> : (
            <form className="mt-4 space-y-3" onSubmit={(e) => { e.preventDefault(); setDone("BNBC-12-" + Math.floor(10000 + Math.random() * 89999)); }}>
              <label className="block text-xs font-bold uppercase tracking-widest">Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded border border-[#1b2a3a]/30 px-3 py-2">{["Workplace dispute", "Suspected mental influence", "Accident / injury", "Household dispute"].map((x) => <option key={x}>{x}</option>)}</select>
              <label className="block text-xs font-bold uppercase tracking-widest">Describe what happened</label>
              <textarea required rows={4} className="w-full rounded border border-[#1b2a3a]/30 px-3 py-2" />
              <button className="rounded bg-[#1b2a3a] px-6 py-2.5 font-bold text-white">Submit report</button>
              <p className="text-[11px] text-[#1b2a3a]/55">Form NS-12 · Reports are not evidence. They may be shared with relevant agencies.</p>
            </form>
          )}
        </div>
        <div className="rounded border border-[#1b2a3a]/20 bg-white p-6">
          <h3 className="text-xl font-extrabold">Mediation rooms · today</h3>
          <div className="mt-4 divide-y divide-[#1b2a3a]/10">{ROOMS.map(([r, n, s]) => <div key={r} className="flex items-center gap-4 py-3"><span className="font-mono2 text-xl font-bold">{r}</span><span className="flex-1 text-sm">{n}</span><span className={`rounded px-2 py-1 text-[11px] font-bold ${CHIP[s]}`}>{s}</span></div>)}</div>
          <p className="mt-3 text-[11px] text-[#1b2a3a]/55">Fluorescent lighting. Turnstile access. Please keep your badge visible.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1100px] items-center gap-6 px-6 pb-14 md:grid-cols-[170px_1fr_170px]">
        <div className="rounded border border-[#1b2a3a]/30 bg-white p-2"><Portrait p={kogan} tone="#b8b04f" /><div className="mt-2 border-t border-[#1b2a3a]/20 pt-2 font-mono2 text-[10px] uppercase tracking-widest">staff · mediator</div></div>
        <div><div className="font-mono2 text-[11px] uppercase tracking-widest text-[#b8b04f]">staff directory</div><h3 className="font-source text-3xl font-semibold">{kogan.name}</h3><p className="text-sm text-[#1b2a3a]/60">{kogan.role}</p><blockquote className="mt-3 border-l-4 border-[#b8b04f] pl-4 font-source text-xl italic">“{kogan.quote}”</blockquote></div>
        <GhostSlot role="Commissioner" className="bg-white/60 text-[#1b2a3a]" />
      </section>

      <div className="bg-white px-6 py-14">
        <div className="mx-auto max-w-[1100px]">
          <Comments id="bnbc" title="Public comments · Docket BNBC-2012-0007" sub="Comments become part of the public record and may be posted without redaction." namePh="Name / organisation (optional)" textPh="Your comment on the proposed rule…" btn="Submit comment" likeIcon="+1" today="Mar 2012" seed={[
            { n: "Comment ID BNBC-0007-0112 · Hyacinth Civil Rights League", t: "§ 4(a) as proposed is overbroad, and lacks any evidentiary standard for 'documented'. We urge withdrawal.", d: "Mar 12", l: 0 },
            { n: "Comment ID BNBC-0007-0113 · Concerned parent", t: "Please add schools. Please add day-care. Please add anywhere there are children.", d: "Mar 12", l: 0 },
            { n: "Comment ID BNBC-0007-0114 · Anonymous", t: "Who decides what is 'documented'? And where do the documents live?", d: "Mar 13", l: 0 },
          ]} cls={{ wrap: "", head: "font-source text-3xl font-semibold", sub: "mt-1 text-sm text-[#1b2a3a]/60", form: "mt-5 grid max-w-2xl gap-3", input: "w-full rounded border border-[#1b2a3a]/30 px-3 py-2.5 outline-none focus:border-[#1b2a3a]", btn: "w-fit rounded bg-[#1b2a3a] px-6 py-2.5 font-bold text-white", list: "mt-8 divide-y divide-[#1b2a3a]/15 border-y border-[#1b2a3a]/15", item: "py-5", name: "font-mono2 text-xs font-bold", text: "mt-1 font-source text-lg", meta: "mt-2 flex gap-4 font-mono2 text-[11px] text-[#1b2a3a]/50", like: "" }} />
        </div>
      </div>
      <footer className="bg-[#1b2a3a] px-6 py-6 text-center text-xs text-white/50">BNBC · Accessibility · Privacy · No FEAR · Last reviewed 14 March 2012</footer>
    </div>
  );
}
