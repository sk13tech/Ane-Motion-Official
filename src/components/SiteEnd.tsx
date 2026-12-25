import { useState } from "react";
import { Check, Copy01, Mail01 } from "@untitledui/icons";
import { contact, profile } from "../content";
import { copyText } from "../lib/clipboard";
import { hrefFor } from "../lib/route";
import { Container } from "./ui";

const action =
  "inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-white px-3 py-2 text-[14px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]";

/** contact and credits, kept to two compact lines — no band, no headings */
export function Footer() {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    if (await copyText(contact.email)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer className="border-t border-[var(--line)] bg-white">
      <Container className="py-7">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="label text-[var(--muted)]">{contact.label}</span>
            <a
              href={contact.mailto}
              className="truncate text-[15px] font-medium text-[var(--ink)] underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--accent-ink)] hover:decoration-[var(--accent)]"
            >
              {contact.email}
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            <a href={contact.mailto} className={action}>
              <Mail01 size={16} />
              Open mail app
            </a>
            <button type="button" onClick={onCopy} className={action}>
              {copied ? <Check size={16} /> : <Copy01 size={16} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[var(--line)] pt-5">
          <p className="label text-[var(--muted)]">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <nav aria-label="Footer" className="flex items-center gap-5">
            <a
              href={hrefFor("home")}
              className="label text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              Links
            </a>
            <a
              href={hrefFor("shop")}
              className="label text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              Shop
            </a>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
