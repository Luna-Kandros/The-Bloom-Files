import { useState } from "react";
import img from "../assets/asklepios.jpg";
import { Comments } from "../components/Comments";
import { Portrait, GhostSlot } from "../components/Portrait";
import { PEOPLE } from "../data/people";
import { Bloom } from "../components/Bloom";

const DOSES = [
  { k: "Low", s: 38, f: 8, h: 6, b: 4, t: "Occasional blooms soften. Most patients report no change to daily life." },
  { k: "Standard", s: 72, f: 18, h: 14, b: 12, t: "Involuntary blooming is prevented in most situations. Mild fatigue is common in the first weeks." },
  { k: "High", s: 94, f: 34, h: 26, b: 48, t: "Reliable suppression and active muting of gifts. Emotional blunting reported; dose review recommended." },
];

const STAGES = ["Discovery", "Preclinical", "Phase I", "Phase II", "Voluntary prescriptions", "Phase III"];

export default function Asklepios() {
  const [d, setD] = useState(1);
  const dose = DOSES[d];
  const moss = PEOPLE.find((p) => p.slug === "valerian-moss")!;
  return (
    <div className="bg-gradient-to-b from-[#dff1f0] via-[#e9f6f5] to-[#cfe8e6] font-sora text-[#0b2f33]">
      <header className="flex flex-wrap items-center gap-6 border-b border-[#0b3b3a]/10 bg-white/60 px-6 py-4 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#0b3b3a] text-xl text-[#3fd2c2]">⚗</div>
          <div><div className="text-sm font-extrabold tracking-[0.2em]">ASKLEPIOS</div><div className="text-[10px] uppercase tracking-[0.2em] text-[#0b3b3a]/60">Neurobotany Research Consortium · Basel · Geneva</div></div>
        </div>
        <nav className="ml-auto hidden gap-6 text-sm text-[#0b3b3a]/70 md:flex">{["Research", "Therapeutics", "Press", "Patients", "Careers"].map((x) => <span key={x} className="cursor-pointer hover:text-[#0b3b3a]">{x}</span>)}</nav>
        <button className="rounded-full bg-[#0b3b3a] px-5 py-2 text-sm font-semibold text-white">Patient portal</button>
      </header>

      <section className="mx-auto grid max-w-[1300px] items-center gap-12 px-6 py-16 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#3fd2c2]/25 px-4 py-1.5 text-xs font-semibold"><i className="h-2 w-2 rounded-full bg-[#0fa8a0]" style={{ animation: "pulse-dot 2s infinite" }} /> Voluntary prescriptions now open</div>
          <h1 className="text-[clamp(48px,7vw,104px)] font-light leading-[0.95] tracking-tight">Calm,<br />by <span className="font-extrabold text-[#0fa8a0]">design.</span></h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#0b2f33]/75">The Bloom is a treatable neuro-biological condition. For people whose gifts disrupt daily life, we developed the first formulation that gives them a quieter day — by choice.</p>
          <div className="mt-8 flex flex-wrap gap-3"><button className="rounded-full bg-[#0fa8a0] px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#0fa8a0]/30">Talk to a clinician</button><button className="rounded-full border border-[#0b3b3a]/30 px-7 py-3.5 font-semibold">Read the research</button></div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-xs font-semibold uppercase tracking-widest text-[#0b3b3a]/55"><span>✓ Strictly voluntary</span><span>✓ Prescription only</span><span>✓ IRB-monitored</span></div>
        </div>
        <div className="relative">
          <img src={img} alt="Asklepios campus" className="h-[520px] w-full rounded-[2.5rem] object-cover shadow-2xl" />
          <div className="absolute -left-6 bottom-10 w-64 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-xl backdrop-blur-xl"><div className="text-[10px] font-bold uppercase tracking-widest text-[#0fa8a0]">Now prescribing</div><div className="mt-1 text-lg font-bold">Moss Formula 3 (MF-3)</div><div className="text-xs text-[#0b2f33]/60">for third-generation carriers</div></div>
          <div className="absolute -right-3 top-10 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-xl backdrop-blur-xl"><div className="font-mono2 text-[10px] uppercase tracking-widest text-[#0b2f33]/50">neurochemical mapping</div><div className="mt-1 flex items-end gap-1">{[30, 55, 40, 70, 48, 85, 60].map((h, i) => <i key={i} className="w-2 rounded-t bg-[#0fa8a0]" style={{ height: h * 0.5 }} />)}</div></div>
        </div>
      </section>

      <section className="bg-[#0b3b3a] px-6 py-20 text-white">
        <div className="mx-auto max-w-[1300px]">
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#3fd2c2]">Mechanism of action</div>
          <h2 className="mt-3 max-w-2xl text-4xl font-light leading-tight md:text-5xl">A quiet circuit, <b className="font-extrabold">left otherwise untouched.</b></h2>
          <div className="mt-12 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {[["01", "Trigger", "Intense emotion drives limbic hyper-reactivity."], ["02", "MF-3", "Dampens the neurochemical trigger without sedating the brain."], ["03", "Calm", "No involuntary bloom. A gift quiet enough to live beside."]].map(([n, t, x], i) => (
              <div key={n} className="contents"><div className="rounded-3xl border border-white/15 bg-white/5 p-7"><div className="font-mono2 text-xs text-[#3fd2c2]">{n}</div><div className="mt-2 text-2xl font-bold">{t}</div><p className="mt-2 text-sm text-white/65">{x}</p></div>{i < 2 ? <div className="mx-auto h-8 w-px bg-[#3fd2c2] md:h-px md:w-12" /> : null}</div>
            ))}
          </div>
          <div className="mt-14 grid gap-8 rounded-[2rem] bg-white/[0.06] p-8 md:grid-cols-[1fr_1.3fr]">
            <div>
              <div className="text-sm font-semibold">Dose explorer <span className="text-white/45">(illustrative)</span></div>
              <div className="mt-4 flex gap-2">{DOSES.map((x, i) => <button key={x.k} onClick={() => setD(i)} className={`rounded-full px-5 py-2 text-sm font-semibold ${d === i ? "bg-[#3fd2c2] text-[#0b3b3a]" : "border border-white/25 text-white/70"}`}>{x.k}</button>)}</div>
              <p className="mt-5 text-white/70">{dose.t}</p>
              <p className="mt-4 text-[11px] text-white/40">Individual results may vary. Not a substitute for supervised care. Many patients choose therapy, community or no treatment at all.</p>
            </div>
            <div className="space-y-4">{[["Bloom suppression", dose.s, "#3fd2c2"], ["Fatigue", dose.f, "#ffd27a"], ["Headache", dose.h, "#ffd27a"], ["Emotional blunting", dose.b, "#ff8a8a"]].map(([l, v, c]) => <div key={l as string}><div className="mb-1 flex justify-between text-xs text-white/60"><span>{l as string}</span><span className="font-mono2">{v as number}%</span></div><div className="h-2.5 rounded-full bg-white/10"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${v}%`, background: c as string }} /></div></div>)}</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 py-20">
        <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#0fa8a0]">Pipeline</div>
        <div className="mt-8 flex gap-0 overflow-x-auto">{STAGES.map((s, i) => <div key={s} className={`relative min-w-[170px] flex-1 px-5 py-5 text-sm font-semibold ${i < 4 ? "bg-[#0fa8a0] text-white" : i === 4 ? "bg-[#0b3b3a] text-[#3fd2c2]" : "bg-white/60 text-[#0b2f33]/50"}`} style={{ clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 0 100%, 18px 50%)", marginLeft: i ? -8 : 0 }}>{i === 4 ? <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#3fd2c2]" style={{ animation: "pulse-dot 1.6s infinite" }} /> : null}{s}</div>)}</div>
      </section>

      <section className="mx-auto grid max-w-[1300px] gap-12 px-6 pb-20 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#0fa8a0]">Press room</div>
          {[["Mar 2012", "Press release", "First formulation: Moss Formula 3 enters voluntary prescription", "Developed by biochemist Valerian Moss, MF-3 gently dampens limbic hyper-reactivity in third-generation carriers. Strictly voluntary; prescription only."], ["Mar 2012", "Statement", "On voluntary use and claims of 'forced medicalization'", "Asklepios opposes any registry or mandatory treatment. Participation in every trial is informed, voluntary and IRB-monitored."], ["Feb 2012", "Event", "Geneva press room opens", "Lakeside open day for journalists. Please note that the laboratories are not part of the tour."]].map(([d2, t, h, b]) => <article key={h} className="mt-6 border-t border-[#0b3b3a]/15 pt-6"><div className="flex gap-3 text-[11px] font-bold uppercase tracking-widest text-[#0fa8a0]"><span>{d2}</span><span className="text-[#0b3b3a]/40">{t}</span></div><h3 className="mt-2 text-2xl font-semibold leading-snug">{h}</h3><p className="mt-2 text-[#0b2f33]/65">{b}</p></article>)}
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#0fa8a0]">Leadership</div>
          <div className="mt-6 grid grid-cols-2 gap-4"><div><Portrait p={moss} tone="#3fd2c2" className="m-arch" /><div className="mt-3 font-bold">{moss.name}</div><div className="text-xs text-[#0b2f33]/55">{moss.role}</div></div><GhostSlot role="Medical director" className="rounded-t-[999px] text-[#0b2f33]" /></div>
          <blockquote className="mt-6 border-l-4 border-[#0fa8a0] pl-4 text-lg font-light italic">“{moss.quote}”</blockquote>
        </div>
      </section>

      <div className="relative overflow-hidden bg-white/50 px-6 py-20">
        <Bloom kind="daisy" color="#0fa8a0" size={220} className="absolute -right-10 top-4 opacity-25" />
        <div className="mx-auto max-w-[1300px]">
          <Comments id="asklepios" title="Patient voices" sub="Shared with permission. Individual results may vary." namePh="First name & initial" textPh="Tell us about your experience…" btn="Share my story" likeIcon="◦ helpful" today="today" seed={[
            { n: "Marta K., teacher", t: "I stopped hiding in the supply closet. A bad meeting is just a bad meeting now. I miss nothing — except the headaches in week one.", d: "3 days ago", l: 41 },
            { n: "Daniel R.", t: "Standard dose. Fatigue faded by week three. My partner says I'm 'quieter'. I think that's the point? Still deciding.", d: "last week", l: 19 },
            { n: "Anonymous", t: "Was told by my employer that it's 'strongly encouraged'. Asklepios says it's voluntary. I'd like to know which one of them is right.", d: "last week", l: 87 },
          ]} cls={{ wrap: "", head: "text-3xl font-light", sub: "mt-2 text-sm text-[#0b2f33]/55", form: "mt-6 grid max-w-xl gap-3", input: "w-full rounded-2xl border border-[#0b3b3a]/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#0fa8a0]", btn: "w-fit rounded-full bg-[#0b3b3a] px-6 py-2.5 text-sm font-semibold text-white", list: "mt-8 grid gap-4 md:grid-cols-3", item: "rounded-3xl border border-white bg-white/80 p-6 shadow-sm", name: "text-sm font-bold text-[#0fa8a0]", text: "mt-2 text-[15px] leading-relaxed text-[#0b2f33]/80", meta: "mt-4 flex items-center justify-between text-xs text-[#0b2f33]/45", like: "rounded-full border border-[#0b3b3a]/15 px-3 py-1 hover:bg-[#3fd2c2]/25" }} />
        </div>
      </div>
      <footer className="bg-[#0b3b3a] px-6 py-8 text-center text-xs text-white/50">© 2012 Asklepios Institute · Basel · Geneva · Research conducted under informed consent and IRB review (monitored by BNBC).</footer>
    </div>
  );
}
