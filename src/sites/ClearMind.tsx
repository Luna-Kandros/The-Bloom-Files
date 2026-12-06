import { useEffect, useState } from "react";
import { Comments } from "../components/Comments";
import { LiteAd } from "../components/Ads";
import { GhostSlot } from "../components/Portrait";

const NEWS = ["BREAKING: coworker 'seemed unusually agreeable' during budget meeting", "WATCHDOG: parents demand blocker screening in school nurses' offices", "ALERT: 3 in 4 viewers say they feel 'watched' at work*", "EXCLUSIVE: the clip THEY don't want you to see", "ACTION: sign the Mandatory Disclosure petition NOW"];

export default function ClearMind() {
  const [sig, setSig] = useState(412306);
  const [signed, setSigned] = useState(false);
  const [vote, setVote] = useState<number | null>(null);
  useEffect(() => { const t = setInterval(() => setSig((s) => s + 1 + Math.floor(Math.random() * 3)), 1800); return () => clearInterval(t); }, []);
  const opts = [["YES — employers must be told", 94], ["NO — I enjoy being manipulated", 3], ["UNSURE", 3]];
  return (
    <div className="bg-[#060d24] font-oswald text-white">
      <div className="flex items-center gap-4 bg-[#d3202e] px-4 py-2">
        <span className="flex items-center gap-2 rounded bg-white px-2 py-0.5 text-sm font-bold uppercase text-[#d3202e]"><i className="h-2 w-2 rounded-full bg-[#d3202e]" style={{ animation: "pulse-dot 1s infinite" }} />Live</span>
        <span className="text-sm font-bold uppercase tracking-widest">Clear Mind Coalition · Public Safety Network</span>
        <span className="ml-auto hidden font-mono2 text-xs md:block">1,204,881 watching</span>
      </div>
      <div className="overflow-hidden bg-[#ffd400] py-1.5 text-[#060d24]"><div className="flex w-max gap-14 whitespace-nowrap text-sm font-bold uppercase" style={{ animation: "marquee 40s linear infinite" }}>{[...NEWS, ...NEWS].map((n, i) => <span key={i}>▲ {n}</span>)}</div></div>

      <section className="mx-auto grid max-w-[1300px] gap-6 px-4 py-10 lg:grid-cols-[1.7fr_1fr]">
        <div className="relative aspect-video overflow-hidden rounded-lg border border-white/15" style={{ background: "radial-gradient(circle at 70% 30%, #1b3a8c, #060d24 70%)" }}>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(#0000 0 3px, #0006 3px 4px)" }} />
          <div className="absolute left-5 top-5 rounded bg-[#d3202e] px-3 py-1 text-sm font-bold uppercase">The Free Will Hour</div>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <div className="inline-block bg-[#ffd400] px-3 py-1 text-sm font-bold uppercase text-[#060d24]">Tonight's question</div>
            <h1 className="mt-2 max-w-3xl font-anton text-[clamp(36px,6vw,84px)] uppercase leading-[0.95]">Is your coworker <span className="text-[#ffd400]">choosing</span> to be nice?</h1>
          </div>
          <div className="absolute right-5 top-5 grid h-16 w-16 place-items-center rounded-full border-2 border-white/70 text-2xl">▶</div>
        </div>
        <div className="space-y-4">
          <div className="rounded-lg border border-white/15 bg-[#0b1840] p-5">
            <div className="text-xs font-bold uppercase tracking-widest text-white/60">National threat level</div>
            <svg viewBox="0 0 200 110" className="mx-auto mt-2 w-full max-w-[260px]"><path d="M10 100 A90 90 0 0 1 190 100" fill="none" stroke="#1e2c66" strokeWidth="16" /><path d="M10 100 A90 90 0 0 1 190 100" fill="none" stroke="url(#tl)" strokeWidth="16" strokeDasharray="283" strokeDashoffset="70" /><defs><linearGradient id="tl"><stop offset="0" stopColor="#ffd400" /><stop offset="1" stopColor="#d3202e" /></linearGradient></defs><g style={{ transformOrigin: "100px 100px", transform: "rotate(48deg)" }}><path d="M100 100 L100 22" stroke="#fff" strokeWidth="3" /></g><circle cx="100" cy="100" r="7" fill="#fff" /></svg>
            <div className="text-center font-anton text-3xl uppercase text-[#d3202e]">Elevated</div>
          </div>
          <div className="rounded-lg border border-white/15 bg-[#0b1840] p-5">
            <div className="text-xs font-bold uppercase tracking-widest text-[#ffd400]">Mandatory Disclosure Act</div>
            <div className="mt-2 font-mono2 text-3xl font-bold">{sig.toLocaleString("en-US")}</div>
            <div className="mt-2 h-3 overflow-hidden rounded bg-white/10"><div className="h-full bg-[#d3202e]" style={{ width: `${Math.min(100, (sig / 500000) * 100)}%` }} /></div>
            <button disabled={signed} onClick={() => { setSig(sig + 1); setSigned(true); }} className="mt-4 w-full rounded bg-[#ffd400] py-3 text-lg font-bold uppercase text-[#060d24] disabled:opacity-50">{signed ? "Thank you, patriot" : "Sign the petition"}</button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-4 py-8">
        <div className="grid gap-4 md:grid-cols-4">{[["01", "Disclosure", "Employers, schools and partners have a right to know."], ["02", "Occupational limits", "Not in courts. Not in police. Not near children."], ["03", "Public safety", "Free will is not negotiable."], ["04", "Transparency", "Clear minds. Clear conscience."]].map(([n, t, d]) => <div key={n} className="rounded-lg border-t-4 border-[#d3202e] bg-[#0b1840] p-5"><div className="font-anton text-5xl text-white/20">{n}</div><div className="mt-1 font-anton text-3xl uppercase">{t}</div><p className="mt-2 font-archivo text-sm text-white/65">{d}</p></div>)}</div>
      </section>

      <section className="mx-auto grid max-w-[1300px] gap-6 px-4 py-10 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-lg bg-white p-6 text-[#060d24]">
          <div className="text-xs font-bold uppercase tracking-widest text-[#d3202e]">Viewer poll</div>
          <h2 className="font-anton text-4xl uppercase leading-tight">Should employers be told?</h2>
          <div className="mt-5 space-y-3">{opts.map(([l, v], i) => <button key={l as string} onClick={() => setVote(i)} className="relative block w-full overflow-hidden rounded border-2 border-[#060d24] p-3 text-left font-bold"><span className="absolute inset-y-0 left-0 bg-[#d3202e]/25 transition-all duration-700" style={{ width: vote === null ? "0%" : `${v}%` }} /><span className="relative flex justify-between"><span>{l as string}</span>{vote !== null ? <span>{v as number}%</span> : null}</span></button>)}</div>
          <p className="mt-3 font-archivo text-[10px] opacity-60">* of respondents to this poll who agreed with us. Axis begins at 90%. Not a scientific survey.</p>
        </div>
        <div><LiteAd /><p className="mt-2 text-center text-xs text-white/40">We'll be right back after this message from our sponsors.</p></div>
      </section>

      <section className="mx-auto max-w-[1300px] px-4 pb-6"><div className="grid max-w-md grid-cols-2 gap-4"><GhostSlot role="Host" className="rounded-lg text-white" /><GhostSlot role="Senior analyst" className="rounded-lg text-white" /></div></section>

      <div className="bg-[#0b1840] px-4 py-14">
        <div className="mx-auto max-w-[1300px]">
          <Comments id="clearmind" title="VIEWER COMMENTS" sub="Moderated for civility and consistency." namePh="Display name" textPh="Share your concern…" btn="POST" likeIcon="👍" today="Just now" seed={[
            { n: "ConcernedMom_1982", t: "My daughter's teacher smiled at her for no reason. I'M JUST ASKING QUESTIONS.", d: "2h ago", l: 842 },
            { n: "Mike_from_Ohio", t: "Finally someone says it. My manager gave me a raise out of nowhere. Coincidence??", d: "3h ago", l: 311 },
            { n: "Dr_Not_A_Doctor", t: "This is why we need disclosure. Also, I do not take questions from people who bloom.", d: "5h ago", l: 97 },
            { n: "quietbloomer", t: "i came here to read the comments. i'm leaving. please stop sharing the clip of me.", d: "6h ago", l: 4 },
          ]} cls={{ wrap: "", head: "font-anton text-5xl tracking-wide", sub: "mt-1 font-archivo text-sm text-white/50", form: "mt-5 grid max-w-xl gap-3", input: "w-full rounded border border-white/20 bg-[#060d24] px-3 py-3 font-archivo outline-none focus:border-[#ffd400]", btn: "w-fit rounded bg-[#d3202e] px-8 py-3 font-bold uppercase tracking-widest", list: "mt-8 space-y-3", item: "rounded border-l-4 border-[#ffd400] bg-[#060d24] p-4", name: "font-bold uppercase tracking-wider text-[#ffd400]", text: "mt-1 font-archivo text-white/85", meta: "mt-3 flex items-center gap-4 font-mono2 text-[11px] text-white/45", like: "font-bold text-white/70" }} />
        </div>
      </div>
      <footer className="bg-[#d3202e] px-4 py-4 text-center text-xs font-bold uppercase tracking-[0.2em]">Clear Mind Coalition · funded by viewers like you (and some others)</footer>
    </div>
  );
}
