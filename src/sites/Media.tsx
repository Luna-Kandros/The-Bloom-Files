import { Comments } from "../components/Comments";
import { Bloom } from "../components/Bloom";
import { PollenFreeAd } from "../components/Ads";
import { GhostSlot } from "../components/Portrait";

const CLIPS = [
  ["He bloomed on the 6 train (WATCH)", "9.1M", "rose", "#ff5c8a"],
  ["BOSS BLOOMS in meeting… then everyone says YES?!", "4.2M", "laurel", "#8be28b"],
  ["Prom queen glows. The whole gym goes silent.", "3.7M", "lily", "#fff1c9"],
  ["Doctor: 'It's NOT contagious.' (is he lying?)", "2.9M", "iris", "#8f7bff"],
  ["Mom films daughter's bloom: 9M views, zero consent", "2.4M", "marigold", "#ffa63a"],
  ["Talk-show brawl: 'manipulation' vs 'mood'", "1.8M", "poppy", "#ff5a4d"],
];
const SHOWS = [["TALK OF THE NATION", "Mon–Fri · 8pm", "Manipulation or mood?"], ["BLOOM WATCH LIVE", "Nightly · 10pm", "Clips. Panic. Cake."], ["THE MEDICATED CITIZEN", "Sun · 7pm", "Meet someone perfectly normal."]];

export default function Media() {
  return (
    <div className="bg-[#12001a] font-archivo text-white">
      <div className="overflow-hidden bg-[#ffe94a] py-1.5 text-[#12001a]"><div className="flex w-max gap-12 whitespace-nowrap font-anton text-sm uppercase" style={{ animation: "marquee 30s linear infinite" }}>{Array.from({ length: 12 }).map((_, i) => <span key={i}>★ the panic, monetized with charm ★ subscribe ★ hit the bell</span>)}</div></div>
      <header className="flex flex-wrap items-center gap-6 px-6 py-4"><div className="font-anton text-4xl uppercase tracking-tight">Bloom<span className="bg-[#ef5fa7] px-2 text-[#12001a]">Watch</span></div><nav className="ml-auto hidden gap-6 font-anton text-lg uppercase tracking-wide md:flex">{["Trending", "Live", "Shows", "Take"].map((x) => <span key={x} className="cursor-pointer hover:text-[#ef5fa7]">{x}</span>)}</nav><button className="bg-[#ef5fa7] px-5 py-2 font-anton uppercase text-[#12001a]">Subscribe</button></header>

      <section className="relative overflow-hidden px-6 py-14">
        <Bloom kind="rose" color="#ef5fa7" size={520} className="absolute -right-20 -top-10 opacity-60" float />
        <div className="relative mx-auto grid max-w-[1300px] items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <h1 className="font-anton text-[clamp(56px,10vw,160px)] uppercase leading-[0.88]">The <span className="bg-[#ffe94a] px-2 text-[#12001a]">panic,</span><br />monetized<br /><span className="text-[#ef5fa7]">with charm.</span></h1>
          <div className="relative aspect-video overflow-hidden rounded-xl border-4 border-[#ef5fa7]" style={{ background: "radial-gradient(circle at 50% 40%, #6a1b5a, #12001a)" }}><Bloom kind="lily" color="#fff" size={220} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" float /><div className="absolute inset-0 grid place-items-center"><div className="grid h-20 w-20 place-items-center rounded-full bg-white text-3xl text-[#12001a]">▶</div></div><div className="absolute bottom-3 left-3 bg-[#ffe94a] px-2 py-0.5 font-anton text-sm uppercase text-[#12001a]">Exclusive</div><div className="absolute bottom-3 right-3 bg-black/70 px-2 py-0.5 text-xs">9,114,208 views</div></div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 py-10">
        <h2 className="font-anton text-5xl uppercase">Trending <span className="text-[#ef5fa7]">now</span></h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{CLIPS.map(([t, v, k, c], i) => <article key={t} className="group cursor-pointer"><div className="relative aspect-video overflow-hidden rounded-lg border-2 border-white/20 transition group-hover:border-[#ef5fa7]" style={{ background: `radial-gradient(circle at 50% 50%, ${c}55, #12001a 70%)` }}><Bloom kind={k} color={c} size={150} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition group-hover:scale-125" /><div className="absolute left-2 top-2 bg-[#ef5fa7] px-2 font-anton text-xs uppercase text-[#12001a]">#{i + 1}</div><div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 text-[11px]">{v} views</div></div><h3 className="mt-3 font-anton text-xl uppercase leading-tight">{t}</h3></article>)}</div>
      </section>

      <section className="mx-auto grid max-w-[1300px] gap-8 px-6 py-14 lg:grid-cols-[1.4fr_1fr]">
        <div><h2 className="font-anton text-5xl uppercase">On <span className="text-[#ffe94a]">air</span></h2><div className="mt-6 divide-y-2 divide-white/15 border-y-2 border-white/15">{SHOWS.map(([a, b, c]) => <div key={a} className="flex flex-wrap items-center justify-between gap-2 py-5"><div><div className="font-anton text-3xl uppercase">{a}</div><div className="text-sm text-white/60">{c}</div></div><div className="bg-[#ffe94a] px-3 py-1 font-anton text-sm uppercase text-[#12001a]">{b}</div></div>)}</div><p className="mt-3 text-[10px] text-white/35">Some guests are compensated for their time. Some opinions are, too.</p><div className="mt-8 grid max-w-lg grid-cols-3 gap-3"><GhostSlot role="Host" className="rounded-lg text-white" /><GhostSlot role="Model medicated citizen" className="rounded-lg text-white" /><GhostSlot role="Provocateur" className="rounded-lg text-white" /></div></div>
        <PollenFreeAd className="self-start" />
      </section>

      <div className="bg-[#1d0a28] px-6 py-14"><div className="mx-auto max-w-[1000px]">
        <Comments id="media" title="Comments" sub="Top comments first. Please keep it civil. (Don't.)" namePh="Your handle" textPh="Add a public comment…" btn="COMMENT" likeIcon="👍" today="just now" seed={[
          { n: "xX_BloomHunter_Xx", t: "this is OBVIOUSLY staged. nobody blooms that pretty. unless they're manipulating the lighting???", d: "3 hours ago", l: 2214 },
          { n: "jessicaaa", t: "my cousin bloomed at the wedding and now no one will sit with her. so thanks for that", d: "5 hours ago", l: 5621 },
          { n: "Dr. Real Doctor (verified*)", t: "*verified by us. As a doctor I can confirm I was paid for this comment, but I stand by it.", d: "6 hours ago", l: 413 },
          { n: "m", t: "that's me in the video. please take it down. please.", d: "6 hours ago", l: 18 },
        ]} cls={{ wrap: "", head: "font-anton text-5xl uppercase", sub: "mt-1 text-sm text-white/50", form: "mt-5 grid max-w-xl gap-3", input: "w-full rounded border-2 border-white/20 bg-[#12001a] px-3 py-3 outline-none focus:border-[#ef5fa7]", btn: "w-fit rounded bg-[#ef5fa7] px-8 py-3 font-anton uppercase text-[#12001a]", list: "mt-8 space-y-5", item: "border-b border-white/10 pb-5", name: "text-sm font-extrabold", text: "mt-1 text-white/85", meta: "mt-2 flex items-center gap-5 text-xs text-white/45", like: "font-bold text-white/70" }} />
      </div></div>
      <footer className="bg-[#ef5fa7] px-6 py-4 text-center font-anton text-sm uppercase tracking-widest text-[#12001a]">BloomWatch · all clips used under the doctrine of "it's news"</footer>
    </div>
  );
}
