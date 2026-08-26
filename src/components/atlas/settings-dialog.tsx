import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LANGS } from "@/lib/atlas/constants";
import { useAtlas } from "@/lib/atlas/store";

export function SettingsDialog() {
  const open = useAtlas((s) => s.settingsOpen);
  const setOpen = useAtlas((s) => s.setSettingsOpen);
  const lang = useAtlas((s) => s.lang);
  const setLang = useAtlas((s) => s.setLang);
  const hideUi = useAtlas((s) => s.hideUi);
  const setHideUi = useAtlas((s) => s.setHideUi);
  const scaleMode = useAtlas((s) => s.scaleMode);
  const setScaleMode = useAtlas((s) => s.setScaleMode);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Controls</DialogTitle>
          <DialogDescription>Display, language, and the year-bar scale.</DialogDescription>
        </DialogHeader>
        <div className="space-y-5 text-sm">
          <label className="flex items-center justify-between gap-3">
            <span>Hide buttons</span>
            <input
              type="checkbox"
              checked={hideUi}
              onChange={(e) => setHideUi(e.target.checked)}
              className="size-4 accent-accent"
            />
          </label>
          <label className="flex items-center justify-between gap-3">
            <span>Language</span>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as typeof lang)}
              className="h-11 rounded-md bg-surface-2 px-2 text-fg shadow-[0_0_0_1px_var(--color-border)]"
            >
              {LANGS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span>Year-bar scale</span>
            <select
              value={scaleMode}
              onChange={(e) => setScaleMode(Number(e.target.value) as 0 | 1 | 2)}
              className="h-11 rounded-md bg-surface-2 px-2 text-fg shadow-[0_0_0_1px_var(--color-border)]"
            >
              <option value={0}>Original (compress antiquity)</option>
              <option value={1}>Linear</option>
              <option value={2}>Modern-weighted</option>
            </select>
          </label>
        </div>
      </DialogContent>
    </Dialog>
  );
}
