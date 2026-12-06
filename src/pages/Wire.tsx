import { useState } from "react";
import { SecHead } from "../components/Common";

type Item = { y: string; tag: string; style: "archive" | "broad" | "wire" | "tab" | "press" | "forum"; src: string; h: string; b: string };

const ITEMS: Item[] = [
  { y: "1890s", tag: "history", style: "archive", src: "Dorofeev Institute · reading room", h: "Case notes, Moscow: 'luminous phenomena in patients'", b: "Faint light about the shoulders during episodes. Flowers, one might say, but made of light. These are not hysterics; they are not ill. I have opened a house for them." },
  { y: "1930s", tag: "history", style: "archive", src: "Dorofeev Institute · reading room", h: "Clinic closed by order. Director detained.", b: "The building changed hands. The director's fate is not recorded, or not recorded where we can read it. For sixty years the house was half-empty." },
  { y: "1985", tag: "history", style: "broad", src: "The Northern Maine Ledger", h: "Billionaire to build university in pine country", b: "Reclusive financier Adam Thompson has bought the lakeshore outside Mills Crossing. The institution, to be called SACRAMENT, will 'serve gifted young people'. Asked what that means, his office declined to say." },
  { y: "1995", tag: "history", style: "press", src: "SACRAMENT Press Office", h: "Moscow's Dorofeev Institute reopens", b: "Restored with a gift from Adam Thompson, the historic clinic becomes a partner institution of SACRAMENT University, with its own administration and its own culture." },
  { y: "2005", tag: "science", style: "wire", src: "Campus security log · Maine", h: "Incident: resonance, Dorm East", b: "Two students, shared emotion, physical proximity. One no longer perceived by staff. Polaroids retained. Counselling offered to all witnesses. Log sealed." },
  { y: "2010", tag: "pop", style: "tab", src: "bloomwatch.tv", h: "WATCH: He bloomed on the 6 train. Look what happens NEXT", b: "A woman watched it happen, and what she did next shocked even the producers. 9 million views and counting. Experts disagree, so we asked an expert who agrees with us." },
  { y: "2011", tag: "faith", style: "forum", src: "Mother Root prayer wall", h: "re: anyone sheltering a seventeen-year-old?", b: "We have a room, a warm kettle, and no forms. Come to the green door. If you are followed, do not come to the green door." },
  { y: "2012", tag: "science", style: "broad", src: "The Metropolitan Ledger", h: "Blockers enter trials; clinicians call it quiet breakthrough", b: "A Basel formulation that dampens limbic over-reaction is now prescribed on a strictly voluntary basis. Open Root's therapists remain unconvinced. 'We are not against medicine,' one told us. 'We are against being told it's the only door.'" },
  { y: "2012", tag: "law", style: "press", src: "Hyacinth League", h: "Statement on workplace dismissals", b: "No statute either way. Employers who dismiss on suspicion will meet us in court. We will win slowly, one binder at a time." },
  { y: "2012", tag: "law", style: "wire", src: "BNBC docket", h: "Draft occupational rule opens for public comment", b: "Proposed limits on gifted persons in courts, police and government service. Rev. 3 superseded; see pencil edits. Comment period open." },
  { y: "2012", tag: "pop", style: "tab", src: "petalsandcurls.com", h: "IS YOUR BOSS A LAUREL? 5 signs you can't unsee", b: "Does he arrive early, win quietly, and never share credit? Congratulations: maybe nothing. But also maybe a Laurel." },
  { y: "2012", tag: "faith", style: "broad", src: "Mills Crossing Courier", h: "Notices: lake road closed Saturday for the students' regatta", b: "Residents are reminded that students are welcome in local shops. Residents are also reminded that they need not wonder about anything else." },
];

const CLS: Record<Item["style"], string> = {
  archive: "bg-[#2a2113] text-[#e8d6a8] font-source border border-[#e8d6a8]/30",
  broad: "bg-[#ece4d4] text-[#1d1a14] font-source",
  wire: "bg-[#06121a] text-[#7de3ff] font-mono2 border border-[#7de3ff]/40",
  tab: "bg-[#ef5fa7] text-[#12001a] font-archivo",
  press: "bg-white text-[#14202c] font-sora",
  forum: "bg-[#0a1a0f] text-[#86e07a] font-mono2 border border-[#86e07a]/30",
};
const HEAD: Record<Item["style"], string> = { archive: "font-cormorant text-3xl italic", broad: "font-playfair text-2xl font-extrabold leading-tight", wire: "text-lg font-bold uppercase leading-tight", tab: "font-anton text-3xl uppercase leading-[0.95]", press: "text-xl font-semibold leading-tight", forum: "text-base font-bold" };

export default function Wire() {
  const [tag, setTag] = useState<string | null>(null);
  const tags = ["history", "science", "law", "faith", "pop"];
  const list = ITEMS.filter((i) => !tag || i.tag === tag);
  return (
    <div className="px-4 pb-10 md:px-6">
      <section className="mx-auto max-w-[1400px] pt-14">
        <SecHead eyebrow="the wire" title="History," em="as it was printed.">Clippings from a dozen outlets, each in its own voice. The same era, read through very different windows.</SecHead>
        <div className="mb-8 flex flex-wrap gap-2">
          <button onClick={() => setTag(null)} className={`mono-label rounded-full border px-3 py-1.5 text-[10px] ${!tag ? "border-white bg-white text-black" : "border-white/20 text-white/60"}`}>all</button>
          {tags.map((t) => (
            <button key={t} onClick={() => setTag(tag === t ? null : t)} className={`mono-label rounded-full border px-3 py-1.5 text-[10px] ${tag === t ? "border-[#b794ff] bg-[#b794ff] text-black" : "border-white/20 text-white/60"}`}>{t}</button>
          ))}
        </div>
        <div className="gap-5 md:columns-2 lg:columns-3">
          {list.map((i, k) => (
            <article key={k} className={`mb-5 break-inside-avoid rounded-xl p-6 ${CLS[i.style]}`} style={{ transform: `rotate(${((k % 3) - 1) * 0.5}deg)` }}>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] opacity-70"><span>{i.src}</span><span className="font-bold">{i.y}</span></div>
              <h3 className={`mt-3 ${HEAD[i.style]}`}>{i.h}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-85">{i.b}</p>
              {i.style === "archive" ? <div className="mt-4 inline-block -rotate-3 border-2 border-[#e8d6a8]/60 px-2 py-0.5 font-mono2 text-[10px] uppercase tracking-widest">copy · reading room</div> : null}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
