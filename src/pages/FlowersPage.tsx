import { useState } from "react";
import { FLOWERS } from "../data/flowers";
import { PEOPLE } from "../data/people";
import { Bloom } from "../components/Bloom";
import { Link } from "../router";

export default function FlowersPage() {
  const [id, setId] = useState("lily");
  const f = FLOWERS.find((x) => x.id === id)!;
  const carriers = PEOPLE.filter((p) => p.flower === id);
  return (
    <div className="px-4 pb-10 md:px-6">
      <section className="mx-auto max-w-[1400px] pt-14">
        <div className="mono-label text-[#b794ff]">floriography</div>
        <h1 className="mt-3 max-w-4xl font-fraunces text-[clamp(48px,8vw,120px)] font-light leading-[0.92] tracking-tight">The Victorian <em className="font-bold text-[#ff8ad8]">language</em> of flowers.</h1>
        <p className="mt-6 max-w-2xl text-lg text-white/65">A person's flower is read from their core personality and stays the same for life. It names the soil of the gift, never the gift itself. Choose one.</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(360px,460px)_1fr]">
          <aside className="relative self-start overflow-hidden rounded-[2rem] border p-8 lg:sticky lg:top-20" style={{ borderColor: f.color + "66", background: `radial-gradient(90% 60% at 50% 0%, ${f.color}30, #0e0919 75%)` }}>
            <div key={f.id} className="pop">
              <div className="grid h-[300px] place-items-center"><Bloom kind={f.id} color={f.color} size={280} float /></div>
              <h2 className="text-center font-fraunces text-5xl">{f.name}</h2>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {f.meaning.map((m) => <span key={m} className="mono-label rounded-full border px-3 py-1 text-[10px]" style={{ borderColor: f.color + "88", color: f.color }}>{m}</span>)}
              </div>
              <div className="mt-6 space-y-4 text-sm">
                <div><div className="mono-label text-[10px] text-white/40">the street reads it as</div><p className="mt-1 text-white/75">{f.street}</p></div>
                <div><div className="mono-label text-[10px] text-white/40">archive note</div><p className="mt-1 text-white/75">{f.note}</p></div>
                <div><div className="mono-label text-[10px] text-white/40">on file</div>
                  {carriers.length ? carriers.map((c) => <Link key={c.slug} to="/people" className="mt-1 block text-white">{c.name}</Link>) : <p className="mt-1 text-white/40">No one filed under this flower yet.</p>}
                </div>
              </div>
            </div>
          </aside>
          <div>
            <div className="grid grid-cols-3 gap-3 md:grid-cols-4 xl:grid-cols-5">
              {FLOWERS.map((x) => (
                <button key={x.id} onClick={() => setId(x.id)} className="group relative aspect-square overflow-hidden rounded-2xl border transition hover:-translate-y-1" style={{ borderColor: id === x.id ? x.color : "#ffffff1c", background: id === x.id ? x.color + "22" : "#0e0919" }}>
                  <div className="absolute inset-0 grid place-items-center transition duration-500 group-hover:scale-110"><Bloom kind={x.id} color={x.color} size={92} /></div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-6 text-left text-sm font-medium">{x.name}</div>
                </button>
              ))}
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ["Law I", "Flowers repeat. Half a floor of an office can be Laurels."],
                ["Law II", "Same flower, different gift. Almost always."],
                ["Law III", "Similar gifts differ by tool, trigger, focus or price."],
              ].map(([a, b]) => (
                <div key={a} className="rounded-2xl border border-white/10 p-5"><div className="mono-label text-[10px] text-[#b794ff]">{a}</div><p className="mt-2 text-sm text-white/70">{b}</p></div>
              ))}
            </div>
            <p className="mt-6 text-sm text-white/45">Want the glossy version? <Link to="/s/petals" className="text-[#e77bff]">Petals &amp; Curls</Link> sells quizzes, pairings and office horoscopes. Serious researchers call it petal astrology.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
