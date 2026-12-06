import { useEffect, useState } from "react";
import { Comments } from "../components/Comments";
import { Link } from "../router";

const BOOT = ["> connecting to relay… ok", "> no logs. no names. no registry.", "> welcome back. keep your voice down."];
const CATS = ["ALL", "DOC", "SHELTER", "HERBAL", "RIDES", "GENERAL"];
const THREADS = [
  { id: 4411, c: "RIDES", t: "night rides north — thurs. two seats. no questions. bring tea.", r: [["anon-7f2", "me."], ["anon-c01", "also me. leaving 9."], ["anon-aa9", "don't post times in the open. pm."]] },
  { id: 4398, c: "DOC", t: "gp, no records, cash — northeast list (keep updating)", r: [["anon-3b8", "boston: kind, won't ask, will write 'migraine'."], ["anon-e44", "upstate: avoid. he called someone last month."], ["anon-1d0", "don't post names. post initials and a street."]] },
  { id: 4390, c: "HERBAL", t: "valerian tea for post-bloom migraine? what actually works", r: [["anon-9a1", "it helps you sleep. it does not stop the bloom. do not tell your sister it does."], ["anon-4f6", "willow bark + dark room. 40 min."], ["anon-0b3", "only one formula blocks. it has a prescription attached. choose carefully."]] },
  { id: 4377, c: "SHELTER", t: "is the tiger's eye back room still open?", r: [["anon-b72", "yes. ask for tea, not for help. they'll know."], ["anon-6c5", "bed tonight. no id. mara runs it."]] },
  { id: 4366, c: "GENERAL", t: "has anyone actually bought a 'mother root seed' ($5,000)", r: [["anon-d18", "bought one. it's burdock."], ["anon-2e7", "mine was geranium. nice jar."], ["anon-f90", "she wanted to know if i was 'ready'. i said i was broke."]] },
];
const DOCS = [["Boston", "family practice", "✔ no records", "ok"], ["Chicago", "psychiatry", "✔ quiet, verified", "ok"], ["Portland, ME", "GP", "◐ mixed", "mid"], ["Upstate NY", "GP", "✖ reported someone", "bad"], ["Montréal", "neurology", "✔ discreet", "ok"]];
const TONE: Record<string, string> = { ok: "text-[#86e07a]", mid: "text-[#ffc857]", bad: "text-[#ff5d73]" };

export default function Quiet() {
  const [lines, setLines] = useState(0);
  const [cat, setCat] = useState("ALL");
  const [open, setOpen] = useState<number | null>(4411);
  useEffect(() => { if (lines < BOOT.length) { const t = setTimeout(() => setLines(lines + 1), 650); return () => clearTimeout(t); } }, [lines]);
  const list = THREADS.filter((t) => cat === "ALL" || t.c === cat);
  return (
    <div className="scanlines relative min-h-screen overflow-hidden bg-[#020a04] font-mono2 text-[#86e07a]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#86e07a]/10 to-transparent" style={{ animation: "scan 7s linear infinite" }} />
      <div className="relative mx-auto max-w-[1100px] px-5 py-8">
        <div className="border border-[#86e07a]/40 p-4 text-xs leading-6">{BOOT.slice(0, lines).map((l) => <div key={l}>{l}</div>)}{lines < BOOT.length ? <span className="blink">█</span> : <span className="text-white/50">&gt; _<span className="blink">█</span></span>}</div>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#86e07a]/30 pb-4"><h1 className="text-4xl font-bold tracking-tight md:text-6xl">QUIET<span className="text-white">::</span>ONES</h1><div className="text-xs text-[#86e07a]/60">no questions · no registry · 13 online</div></div>
        <div className="mt-6 border-l-4 border-[#ffc857] bg-[#ffc857]/10 p-4 text-sm text-[#ffc857]">⚠ PINNED — herbs do not stop the Bloom. they help you sleep and take the edge off a migraine. only one formula actually blocks, and it comes with a prescription. do not trust anyone who sells you a "natural blocker".</div>

        <div className="mt-8 grid gap-6 md:grid-cols-[170px_1fr]">
          <nav className="flex flex-wrap gap-2 md:block md:space-y-1">{CATS.map((c) => <button key={c} onClick={() => setCat(c)} className={`block w-full border px-3 py-2 text-left text-xs transition ${cat === c ? "border-[#86e07a] bg-[#86e07a] text-black" : "border-[#86e07a]/30 hover:border-[#86e07a]"}`}>[{c}]</button>)}</nav>
          <div className="space-y-3">{list.map((t) => (
            <div key={t.id} className="border border-[#86e07a]/30">
              <button onClick={() => setOpen(open === t.id ? null : t.id)} className="flex w-full items-start gap-3 p-4 text-left hover:bg-[#86e07a]/5"><span className="text-xs text-[#86e07a]/50">#{t.id}</span><span className="border border-[#86e07a]/50 px-1.5 text-[10px]">{t.c}</span><span className="flex-1 font-bold text-white">{t.t}</span><span className="text-xs text-[#86e07a]/60">{t.r.length} ▸</span></button>
              {open === t.id ? <div className="space-y-3 border-t border-[#86e07a]/20 bg-black/40 p-4 text-sm">{t.r.map(([n, x], i) => <div key={i}><span className="text-[#86e07a]/60">&lt;{n}&gt;</span> <span className="text-white/85">{x}</span></div>)}{t.c === "SHELTER" ? <Link to="/s/tigerseye" className="inline-block border border-[#86e07a] px-3 py-1 text-xs">→ walk past the shop window</Link> : null}</div> : null}
            </div>
          ))}</div>
        </div>

        <h2 className="mt-14 text-xl font-bold text-white">// doctors, as reported (initials only)</h2>
        <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[480px] text-sm"><thead className="text-left text-[11px] uppercase text-[#86e07a]/50"><tr><th className="py-2">region</th><th>type</th><th>trust</th></tr></thead><tbody>{DOCS.map(([a, b, c, d]) => <tr key={a} className="border-t border-[#86e07a]/15"><td className="py-3 text-white">{a}</td><td>{b}</td><td className={TONE[d]}>{c}</td></tr>)}</tbody></table></div>

        <div className="mt-14">
          <Comments id="quiet" title="// reply to the board" sub="posts are not stored on a server. they live in your browser. clear them when you leave." namePh="handle (anything)" textPh="say what you need or what you can give…" btn="[ send ]" likeIcon="+" today="now" seed={[
            { n: "anon-5e1", t: "if you're reading this at 3am: you're not the only one awake. kettle's on at the shop until 2.", d: "03:12", l: 44 },
            { n: "anon-88a", t: "reminder: no photos. no names. no 'just checking in' dms from strangers.", d: "yesterday", l: 71 },
            { n: "anon-0c9", t: "she asked if i trust the quiet ones more than the commission. i said: i trust the people who don't write things down.", d: "yesterday", l: 29 },
          ]} cls={{ wrap: "", head: "text-xl font-bold text-white", sub: "mt-1 text-xs text-[#86e07a]/55", form: "mt-4 grid gap-2", input: "w-full border border-[#86e07a]/40 bg-black px-3 py-2 text-sm text-white outline-none placeholder:text-[#86e07a]/35 focus:border-[#86e07a]", btn: "w-fit border border-[#86e07a] px-5 py-2 text-xs hover:bg-[#86e07a] hover:text-black", list: "mt-6 space-y-3", item: "border-l-2 border-[#86e07a]/50 bg-[#86e07a]/[0.04] p-3", name: "text-xs text-[#86e07a]/70", text: "mt-1 text-sm text-white/90", meta: "mt-2 flex gap-4 text-[10px] text-[#86e07a]/45", like: "hover:text-[#86e07a]" }} />
        </div>
      </div>
    </div>
  );
}
