import { useState } from "react";
import { Comments } from "../components/Comments";
import { SobrietySign } from "../components/Ads";
import { GhostSlot } from "../components/Portrait";

const EVENTS: Record<string, string[]> = {
  "Outdoor concert": ["Bloom hazard clause BHC-2", "Quiet-room plan", "Staff response protocol", "Filming policy signage"],
  "Restaurant opening": ["Bloom hazard clause BHC-1", "Emotional Sobriety Zone (optional)", "Staff response protocol"],
  "School fair": ["Bloom hazard clause BHC-2", "Counselor on site", "No-filming notice to parents"],
  "Private party": ["Registration (only if > 40 guests)", "Noise permit"],
};

export default function City() {
  const [ev, setEv] = useState("Outdoor concert");
  const [n, setN] = useState(300);
  const days = Math.round(4 + n / 60 + (ev === "Private party" ? -3 : 2));
  return (
    <div className="bg-[#1c2430] font-public text-[#dde6f0]">
      <div className="flex items-center justify-between bg-[#0f151d] px-6 py-1.5 text-[11px] text-white/50"><span>Dial 311 for non-emergency services</span><span>EN · ES · FR</span></div>
      <header className="flex flex-wrap items-center gap-5 border-b border-white/10 bg-[#27313f] px-6 py-4">
        <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#9aa8ba] text-2xl text-[#1c2430]">◈</div>
        <div><div className="text-lg font-extrabold">City Services</div><div className="text-xs text-white/50">Neuro-Services Office</div></div>
        <nav className="ml-auto hidden gap-6 text-sm font-semibold text-white/70 md:flex">{["Permits", "Report", "Safety", "Meetings", "Pay"].map((x) => <span key={x} className="cursor-pointer hover:text-white">{x}</span>)}</nav>
      </header>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1100px]"><h1 className="text-[clamp(40px,6vw,80px)] font-extrabold leading-none tracking-tight">How can we help?</h1><div className="mt-6 flex max-w-2xl overflow-hidden rounded-lg bg-white"><input placeholder="Search services, permits, forms…" className="flex-1 px-5 py-4 text-[#1c2430] outline-none" /><button className="bg-[#5fd0c9] px-8 font-bold text-[#0f151d]">Search</button></div>
          <div className="mt-8 grid gap-3 md:grid-cols-4">{[["Event permits", "Hazard clauses & plans"], ["Report a concern", "Anonymous · quick"], ["Sobriety Zone", "Certify your venue"], ["Neighbourhood watch", "Register your block"]].map(([a, b]) => <div key={a} className="cursor-pointer rounded-xl border border-white/10 bg-[#27313f] p-5 transition hover:-translate-y-1 hover:border-[#5fd0c9]"><div className="text-lg font-bold">{a}</div><div className="mt-1 text-xs text-white/50">{b}</div><div className="mt-5 text-[#5fd0c9]">→</div></div>)}</div></div>
      </section>

      <section className="px-6 pb-16"><div className="mx-auto grid max-w-[1100px] gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#27313f] p-7">
          <div className="text-xs font-bold uppercase tracking-widest text-[#5fd0c9]">Permit explorer</div>
          <div className="mt-4 flex flex-wrap gap-2">{Object.keys(EVENTS).map((e) => <button key={e} onClick={() => setEv(e)} className={`rounded-full px-4 py-2 text-sm font-semibold ${ev === e ? "bg-[#5fd0c9] text-[#0f151d]" : "border border-white/20 text-white/70"}`}>{e}</button>)}</div>
          <label className="mt-6 block text-sm text-white/60">Expected attendance: <b className="text-white">{n}</b></label>
          <input type="range" min={20} max={5000} step={10} value={n} onChange={(e) => setN(+e.target.value)} className="w-full text-[#5fd0c9]" />
          <div className="mt-6 space-y-2">{EVENTS[ev].map((x) => <label key={x} className="flex items-center gap-3 rounded-lg bg-white/5 px-4 py-3 text-sm"><input type="checkbox" /> {x}</label>)}</div>
          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm"><span className="text-white/60">Estimated review time</span><b className="text-2xl">{Math.max(2, days)} days</b></div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#27313f] p-7">
          <div className="text-xs font-bold uppercase tracking-widest text-[#5fd0c9]">This week · Neuro-Services dashboard</div>
          <div className="mt-6 space-y-5">{[["Concern reports received", 412, 100, "#9aa8ba"], ["Reviewed", 38, 9, "#5fd0c9"], ["Referred to BNBC", 9, 2.2, "#ffc857"]].map(([l, v, w, c]) => <div key={l as string}><div className="flex justify-between text-sm"><span>{l as string}</span><b className="font-mono2">{v as number}</b></div><div className="mt-1 h-3 rounded-full bg-white/10"><div className="h-full rounded-full" style={{ width: `${w}%`, background: c as string }} /></div></div>)}</div>
          <p className="mt-6 text-xs text-white/45">Reports are anonymous. Reports are retained for monitoring purposes. Monitoring is routine.</p>
        </div>
      </div></section>

      <section className="bg-[#27313f] px-6 py-16"><div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-[1fr_1fr]"><div><div className="text-xs font-bold uppercase tracking-widest text-[#5fd0c9]">Voluntary program</div><h2 className="mt-2 text-4xl font-extrabold leading-tight">Make your venue an Emotional Sobriety Zone.</h2><p className="mt-4 text-white/65">A calm, clearly signed environment for staff and guests. Participating venues receive a window sign and a listing in the City directory. No inspection required.</p><div className="mt-6 grid max-w-sm grid-cols-2 gap-3"><GhostSlot role="Deputy mayor" className="rounded-lg text-white" /><GhostSlot role="Neuro-Services director" className="rounded-lg text-white" /></div></div><div className="text-white"><SobrietySign /></div></div></section>

      <div className="px-6 py-16"><div className="mx-auto max-w-[1100px]">
        <Comments id="city" title="311 · Public feedback" sub="Tickets are reviewed within 5–10 business days." namePh="Name (optional)" textPh="Describe your request or concern…" btn="Submit ticket" likeIcon="▲ me too" today="Open" seed={[
          { n: "Ticket #311-20418 · Closed", t: "Neighbour has been 'unusually pleasant' for three weeks. Please advise.", d: "Referred", l: 12 },
          { n: "Ticket #311-20502 · Open", t: "Requesting an Emotional Sobriety Zone sign for our bakery. We have no blooming staff. Hand on heart.", d: "Open", l: 3 },
          { n: "Ticket #311-20533 · Closed", t: "Why is my block on the watch list? I did not register for a watch.", d: "Closed — no action", l: 47 },
        ]} cls={{ wrap: "", head: "text-3xl font-extrabold", sub: "mt-1 text-sm text-white/50", form: "mt-5 grid max-w-xl gap-3", input: "w-full rounded-lg border border-white/15 bg-[#27313f] px-4 py-3 outline-none focus:border-[#5fd0c9]", btn: "w-fit rounded-lg bg-[#5fd0c9] px-6 py-3 font-bold text-[#0f151d]", list: "mt-8 space-y-3", item: "rounded-xl border border-white/10 bg-[#27313f] p-5", name: "font-mono2 text-xs font-bold text-[#5fd0c9]", text: "mt-2", meta: "mt-3 flex justify-between text-xs text-white/40", like: "" }} />
      </div></div>
      <footer className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/40">City Services · Privacy · Accessibility · Open Data · Routine monitoring in effect</footer>
    </div>
  );
}
