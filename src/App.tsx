import { useEffect, useState, type ComponentType } from "react";
import { useHash } from "./router";
import { siteById, type Site } from "./data/sites";
import { ArchiveBar, ArchiveFooter, CaptureFoot, Dock, Veil } from "./components/Frame";
import Hub from "./pages/Hub";
import Setting from "./pages/Setting";
import BloomPage from "./pages/BloomPage";
import People from "./pages/People";
import FlowersPage from "./pages/FlowersPage";
import Wire from "./pages/Wire";
import Vault from "./pages/Vault";
import Asklepios from "./sites/Asklepios";
import OpenRoot from "./sites/OpenRoot";
import Hyacinth from "./sites/Hyacinth";
import ClearMind from "./sites/ClearMind";
import MotherRoot from "./sites/MotherRoot";
import AshenVow from "./sites/AshenVow";
import Seraphina from "./sites/Seraphina";
import Bnbc from "./sites/Bnbc";
import Sacrament from "./sites/Sacrament";
import Mills from "./sites/Mills";
import Quiet from "./sites/Quiet";
import Media from "./sites/Media";
import City from "./sites/City";
import Petals from "./sites/Petals";
import TigersEye from "./sites/TigersEye";

const SITE_PAGES: Record<string, ComponentType> = {
  asklepios: Asklepios,
  openroot: OpenRoot,
  hyacinth: Hyacinth,
  clearmind: ClearMind,
  motherroot: MotherRoot,
  ashenvow: AshenVow,
  seraphina: Seraphina,
  bnbc: Bnbc,
  sacrament: Sacrament,
  mills: Mills,
  quiet: Quiet,
  media: Media,
  city: City,
  petals: Petals,
  tigerseye: TigersEye,
};

const PAGES: Record<string, { C: ComponentType; title: string }> = {
  "/": { C: Hub, title: "The Bloom Files" },
  "/setting": { C: Setting, title: "The Setting · The Bloom Files" },
  "/bloom": { C: BloomPage, title: "How the Bloom Works · The Bloom Files" },
  "/people": { C: People, title: "People Index · The Bloom Files" },
  "/flowers": { C: FlowersPage, title: "Language of Flowers · The Bloom Files" },
  "/wire": { C: Wire, title: "The Wire · The Bloom Files" },
  "/vault": { C: Vault, title: "Vault · The Bloom Files" },
};

const siteFor = (h: string): Site | undefined => (h.startsWith("/s/") ? siteById(h.slice(3)) : undefined);

export default function App() {
  const hash = useHash();
  const [shown, setShown] = useState(hash);
  const [veil, setVeil] = useState<{ p: "idle" | "in" | "out"; site?: Site }>({ p: "idle" });

  useEffect(() => {
    if (hash === shown) return;
    const target = siteFor(hash);
    setVeil({ p: "in", site: target });
    const t1 = window.setTimeout(() => {
      setShown(hash);
      window.scrollTo(0, 0);
      setVeil({ p: "out", site: target });
    }, 420);
    const t2 = window.setTimeout(() => setVeil({ p: "idle" }), 880);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [hash]);

  const site = siteFor(shown);
  const SiteC = site ? SITE_PAGES[site.id] : undefined;
  const page = PAGES[shown] ?? PAGES["/"];

  useEffect(() => {
    document.title = site ? `${site.name} — captured · The Bloom Files` : page.title;
  }, [site, page]);

  return (
    <div className="grain min-h-screen bg-[#0b0716] text-[#ece6ff]">
      <ArchiveBar site={site} path={shown} />
      <div key={shown}>
        {site && SiteC ? (
          <>
            <SiteC />
            <CaptureFoot site={site} />
          </>
        ) : (
          <>
            <page.C />
            <ArchiveFooter />
          </>
        )}
      </div>
      <Dock currentId={site?.id} />
      <Veil p={veil.p} site={veil.site} />
    </div>
  );
}
