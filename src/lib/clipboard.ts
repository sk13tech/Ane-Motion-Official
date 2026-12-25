/** clipboard with a legacy fallback — Instagram's WebView is inconsistent */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

export type ShareResult = "shared" | "copied" | "cancelled" | "failed";

/** native share sheet where it exists, copy-link everywhere else */
export async function sharePage(): Promise<ShareResult> {
  const url = window.location.href;
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: document.title,
        text: "Ane Motion — one link for every channel",
        url,
      });
      return "shared";
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return "cancelled";
    }
  }
  return (await copyText(url)) ? "copied" : "failed";
}
