import { useRef, useState } from "react";
import { Bloom } from "../components/Bloom";

const SECRETS = [
  { k: "Manufactured panic", t: "Certain corporate and political donors covertly fund anti-Bloom media pundits to depress gifted social status — and quietly recruit useful mental-gift carriers into private security and politics.", c: "#ff5d73" },
  { k: "The shadow elites", t: "Wealthy persuasion and memory carriers — Damien Sinclair's circles among them — buy off-record care and steer the regulatory debate from behind the curtain, publicly backing 'safety' laws.", c: "#ffc857" },
  { k: "The Ashen Vow's founder", t: "Founded and led by a charismatic, hidden persuasion-type bloomer who uses his own gift in sermons to induce fear and loyalty in ordinary followers while concealing what he is.", c: "#c4c9d4" },
  { k: "Biology · generations 1–3", t: "Anatomically identical to ordinary people, on MRI or autopsy. Blooming lives in specialized neural wiring and metabolic activity visible only on expensive fMRI — which is why a targeted drug can sedate the circuit without harming the brain.", c: "#7de3ff" },
  { k: "Biology · generation 4", t: "Children of two gifted parents grow true congenital micro-structures in existing organs, specific to their flower and gift: resonating sinuses for a wind-flower, altered secretory glands for a contact flower, thickened cortical regions visible on ordinary MRI. They use their gifts like breathing, and bloom visibly only under acute stress or wrong medication. (Example: Oliver, windflower.)", c: "#b794ff" },
  { k: "The medication trap", t: "Third-generation blockers fail completely on fourth-generation carriers. Experimental blockers aimed at the mutated structures debilitate the child like impairing a vital organ. Classified clinical notes mention rare, unconfirmed cases — kept quiet to avoid panic.", c: "#ff8ad8" },
  { k: "The experiment theory", t: "Darkest of the four origin theories — and the wrong one.", c: "#7be3a1" },
];

function Seal({ s }: { s: (typeof SECRETS)[number] }) {
  const [open, setOpen] = useState(false);
  const [hold, setHold] = useState(false);
  const t = useRef<number | undefined>(undefined);
  const start = () => { setHold(true); t.current = window.setTimeout(() => { setOpen(true); setHold(false); }, 1100); };
  const stop = () => { setHold(false); window.clearTimeout(t.current); };
  return (
    <div className="relative min-h-[230px] overflow-hidden rounded-3xl border p-7" style={{ borderColor: s.c + "55", background: `linear-gradient(150deg, ${s.c}14, #0e0919 70%)` }}>
      <div className="mono-label text-[10px]" style={{ color: s.c }}>gm only</div>
      <h3 className="mt-2 font-fraunces text-2xl">{s.k}</h3>
      <p className={`mt-3 leading-relaxed text-white/75 transition duration-700 ${open ? "" : "select-none blur-md"}`}>{s.t}</p>
      {!open ? (
        <button onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onKeyDown={(e) => e.key === "Enter" && setOpen(true)} className="absolute inset-0 grid place-items-center bg-[#0b0716]/60 backdrop-blur-[3px]" aria-label="Hold to reveal">
          <div className="text-center">
            <svg viewBox="0 0 100 100" className="mx-auto h-20 w-20 -rotate-90">
              <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff22" strokeWidth="3" />
              <circle cx="50" cy="50" r="45" fill="none" stroke={s.c} strokeWidth="3" strokeDasharray="283" strokeDashoffset={hold ? 0 : 283} style={{ transition: hold ? "stroke-dashoffset 1.1s linear" : "none" }} />
            </svg>
            <div className="mono-label mt-2 text-[10px] text-white/60">hold to unseal</div>
          </div>
        </button>
      ) : null}
    </div>
  );
}

export default function Vault() {
  return (
    <div className="relative overflow-hidden px-4 pb-10 md:px-6">
      <Bloom kind="rose" color="#ff8ad8" size={420} float className="absolute -right-20 top-10 opacity-40" />
      <section className="relative mx-auto max-w-[1400px] pt-14">
        <div className="mono-label flex items-center gap-3 text-[#ff8ad8]"><span className="h-px w-10 bg-[#ff8ad8]/60" /> buried · 1 secret, in many parts</div>
        <h1 className="mt-4 font-fraunces text-[clamp(56px,11vw,170px)] font-black leading-[0.85] tracking-tighter text-[#ff8ad8]">THE <span className="stroke-text">VAULT</span></h1>
        <div className="mt-8 max-w-2xl rounded-2xl border border-[#ff8ad8]/40 bg-[#ff8ad8]/[0.07] p-6 text-white/80">
          <b className="text-white">Game-master eyes only.</b> No NPC knows the full picture. Never reveal directly: let it surface through investigation, leaked documents, or high-level insiders. Each seal opens only if you hold it.
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SECRETS.map((s) => <Seal key={s.k} s={s} />)}
        </div>
      </section>
    </div>
  );
}
