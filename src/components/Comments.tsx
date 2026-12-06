import { useEffect, useState, type CSSProperties } from "react";

export type Comment = { n: string; t: string; d?: string; l?: number };

export type CommentCls = {
  wrap?: string;
  head?: string;
  sub?: string;
  list?: string;
  item?: string;
  name?: string;
  text?: string;
  meta?: string;
  like?: string;
  form?: string;
  input?: string;
  btn?: string;
};

type Props = {
  id: string;
  seed: Comment[];
  title: string;
  sub?: string;
  cls: CommentCls;
  namePh?: string;
  textPh?: string;
  btn?: string;
  likeIcon?: string;
  today?: string;
  itemStyle?: (i: number) => CSSProperties;
  prepend?: boolean;
};

/** Per-site comment board. Each site passes its own class set, so it always looks native. */
export function Comments({ id, seed, title, sub, cls, namePh = "Name", textPh = "Write something…", btn = "Post", likeIcon = "♥", today = "just now", itemStyle, prepend = true }: Props) {
  const key = `bloomfiles-comments-${id}`;
  const [mine, setMine] = useState<Comment[]>([]);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [n, setN] = useState("");
  const [t, setT] = useState("");
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setMine(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, [key]);
  const all = prepend ? [...mine, ...seed] : [...seed, ...mine];
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!t.trim()) return;
    const next = [{ n: n.trim() || "Anonymous", t: t.trim(), d: today, l: 0 }, ...mine];
    setMine(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    setT("");
  };
  return (
    <section className={cls.wrap}>
      <h3 className={cls.head}>{title}</h3>
      {sub ? <p className={cls.sub}>{sub}</p> : null}
      <form onSubmit={submit} className={cls.form}>
        <input value={n} onChange={(e) => setN(e.target.value)} placeholder={namePh} className={cls.input} />
        <textarea value={t} onChange={(e) => setT(e.target.value)} placeholder={textPh} rows={2} className={cls.input} />
        <button type="submit" className={cls.btn}>
          {btn}
        </button>
      </form>
      <div className={cls.list}>
        {all.map((c, i) => {
          const k = `${c.n}-${c.t.slice(0, 12)}-${i}`;
          const on = liked[k];
          return (
            <article key={k} className={cls.item} style={itemStyle?.(i)}>
              <div className={cls.name}>{c.n}</div>
              <p className={cls.text}>{c.t}</p>
              <div className={cls.meta}>
                <span>{c.d}</span>
                <button type="button" className={cls.like} onClick={() => setLiked({ ...liked, [k]: !on })}>
                  {likeIcon} {(c.l ?? 0) + (on ? 1 : 0)}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
