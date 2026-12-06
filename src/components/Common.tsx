import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

export function Reveal({ children, className = "", delay = 0, style }: { children: ReactNode; className?: string; delay?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            setOn(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${on ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

export function CountUp({ to, className = "" }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) {
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / 1200);
          setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref} className={className}>
      {v.toLocaleString("en-US")}
    </span>
  );
}

/** Frame-style section heading: mono eyebrow + big display line. */
export function SecHead({ eyebrow, title, em, children, align = "left" }: { eyebrow: string; title: string; em?: string; children?: ReactNode; align?: "left" | "center" }) {
  return (
    <div className={`mb-10 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <div className="mono-label mb-3 flex items-center gap-3 text-[#b794ff]">
        <span className="h-px w-8 bg-[#b794ff]/60" />
        {eyebrow}
      </div>
      <h2 className="font-fraunces text-4xl font-light leading-[1.02] tracking-tight md:text-6xl">
        {title} {em ? <em className="font-semibold italic text-[#d9c4ff]">{em}</em> : null}
      </h2>
      {children ? <div className="mt-5 text-base leading-relaxed text-white/65 md:text-lg">{children}</div> : null}
    </div>
  );
}

export function Tag({ children, color = "#b794ff" }: { children: ReactNode; color?: string }) {
  return (
    <span className="mono-label inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px]" style={{ borderColor: color + "66", color }}>
      {children}
    </span>
  );
}
