import { useEffect, useState } from "react";

export type Route = "home" | "shop";

const SHOP_WORDS = ["shop", "store"];

function clean(v: string): Route | null {
  const s = v.replace(/\/+$/, "").split(/[?#]/)[0].trim().toLowerCase();
  return SHOP_WORDS.includes(s) ? "shop" : null;
}

function fromHash(): Route | null {
  return clean(window.location.hash.replace(/^#\/?/, ""));
}

function fromPath(): Route | null {
  const seg = window.location.pathname.replace(/\/+$/, "").split("/").pop() ?? "";
  return clean(seg);
}

function parse(): Route {
  return fromHash() ?? fromPath() ?? "home";
}

/** "#/shop" — the public routes only. There is no admin route here. */
export const hrefFor = (to: Route): string => (to === "home" ? "#/" : `#/${to}`);

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parse);

  useEffect(() => {
    const onChange = () => {
      setRoute(parse());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onChange);
    window.addEventListener("popstate", onChange);
    return () => {
      window.removeEventListener("hashchange", onChange);
      window.removeEventListener("popstate", onChange);
    };
  }, []);

  return route;
}
