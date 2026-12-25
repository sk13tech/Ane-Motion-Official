import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Home } from "./components/Home";
import { Shop } from "./components/Shop";
import { Footer } from "./components/SiteEnd";
import { TopBar } from "./components/TopBar";
import { useLiveCounts } from "./lib/counts";
import { useLatestVideo } from "./lib/media";
import { useProducts } from "./lib/products";
import { useRoute } from "./lib/route";
import { TEMPLATE } from "./templates";

export default function App() {
  const reduce = !!useReducedMotion();
  const route = useRoute();
  const { avatars } = useLiveCounts();
  const { videos } = useLatestVideo();
  const { items, state, retry } = useProducts();
  const vars = TEMPLATE.vars as unknown as CSSProperties;

  return (
    <div className="min-h-screen bg-white text-[var(--ink)]" style={vars}>
      <TopBar route={route} avatar={avatars.youtube} />
      <motion.main
        key={route}
        initial={reduce ? undefined : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 0.8, 0.3, 1] }}
      >
        {route === "shop" ? (
          <Shop items={items} state={state} retry={retry} />
        ) : (
          <Home avatars={avatars} videos={videos} />
        )}
      </motion.main>
      <Footer />
    </div>
  );
}
