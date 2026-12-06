import { useEffect, useState, type AnchorHTMLAttributes } from "react";

export function useHash() {
  const read = () => (typeof location !== "undefined" ? location.hash.slice(1) || "/" : "/");
  const [h, setH] = useState(read);
  useEffect(() => {
    const f = () => setH(read());
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return h;
}

export const go = (to: string) => {
  window.location.hash = to;
};

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string };
export function Link({ to, children, ...rest }: LinkProps) {
  return (
    <a href={"#" + to} {...rest}>
      {children}
    </a>
  );
}
