import { useRef, useState, type ReactNode } from "react";
import { Link01, Share01, ShoppingBag01 } from "@untitledui/icons";
import { avatarSeeds, profile } from "../content";
import { sharePage } from "../lib/clipboard";
import { hrefFor, type Route } from "../lib/route";
import { HandleAvatar, Mark } from "./ui";

function Tab({
  to,
  active,
  children,
}: {
  to: Route;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={hrefFor(to)}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-[14px] font-semibold transition-colors ${
        active
          ? "bg-white text-[var(--ink)] shadow-[0_1px_2px_rgba(16,24,40,0.08)]"
          : "text-[var(--muted)] hover:text-[var(--ink)]"
      }`}
    >
      {children}
    </a>
  );
}

export function TopBar({ route, avatar }: { route: Route; avatar: string }) {
  const [label, setLabel] = useState("Share");
  const timer = useRef<number | undefined>(undefined);

  const onShare = async () => {
    const r = await sharePage();
    if (r === "copied" || r === "failed") {
      setLabel(r === "copied" ? "Link copied" : "Couldn't copy");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setLabel("Share"), 2200);
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-3 px-5 sm:px-8">
        <a
          href={hrefFor("home")}
          className="flex min-w-0 items-center gap-2.5"
          aria-label="Ane Motion home"
        >
          <HandleAvatar
            src={avatar}
            fallbackSrc={avatarSeeds.youtube}
            size={34}
            alt="Ane Motion profile picture"
            className="rounded-[10px] border border-[var(--line)]"
            fallback={<Mark size={34} />}
          />
          <span className="hidden truncate text-[16px] font-semibold tracking-[-0.01em] sm:inline">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1 rounded-xl bg-[var(--surface)] p-1">
          <Tab to="home" active={route === "home"}>
            <Link01 size={16} />
            Links
          </Tab>
          <Tab to="shop" active={route === "shop"}>
            <ShoppingBag01 size={16} />
            Shop
          </Tab>
        </nav>

        <button
          type="button"
          onClick={onShare}
          aria-label="Share this page"
          className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-white px-3 py-2.5 text-[14px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface)] sm:px-3.5"
        >
          <Share01 size={16} />
          <span className="hidden sm:inline">{label}</span>
        </button>
      </div>
    </header>
  );
}
