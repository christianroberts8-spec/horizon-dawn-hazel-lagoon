import { useEffect, useState } from "react";
import { useAtlas } from "@/lib/atlas/store";

export function YearToast() {
  const toast = useAtlas((s) => s.toast);
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (!toast) return;
    setText(toast);
    setVisible(true);
    const t = window.setTimeout(() => setVisible(false), 900);
    return () => window.clearTimeout(t);
  }, [toast]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
      <p className="font-display text-[min(22vw,10rem)] leading-none font-medium tracking-tight text-fg/18">
        {text}
      </p>
    </div>
  );
}