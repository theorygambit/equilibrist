import type { ReactNode } from "react";
import { useStore } from "../core/useStore";
import { reading } from "../services/ReadingStore";
import { settings, TEXT_STEPS, type ReadMode, type ThemeChoice } from "../services/SettingsStore";
import { THEORY_GAMBIT_GAMES } from "../services/library";
import { IconExternal, IconMinus, IconPages, IconPlus, IconScroll } from "./Icons";
import { Sheet } from "./Sheet";

const THEMES: { id: ThemeChoice; label: string; hint: string }[] = [
  { id: "auto", label: "Auto", hint: "Follows your device" },
  { id: "dark", label: "Void", hint: "Bone on near black" },
  { id: "light", label: "Bone", hint: "Void ink on bone" },
];
const MODES: { id: ReadMode; label: string; hint: string; icon: ReactNode }[] = [
  { id: "pages", label: "Pages", hint: "Swipe to turn", icon: <IconPages /> },
  { id: "scroll", label: "Scroll", hint: "One long column", icon: <IconScroll /> },
];
const GOALS = [5, 10, 15, 25];

/** Theme, text size, how pages turn, and the daily goal. */
export function SettingsSheet({ total, onClose }: { total: number; onClose: () => void }) {
  const s = useStore(settings);
  const r = useStore(reading);
  return (
    <Sheet label="Display and reading settings" onClose={onClose} header="Display">
      <div className="rd-setting">
        <p className="rd-setting__label">Theme</p>
        <div className="rd-seg" role="radiogroup" aria-label="Theme">
          {THEMES.map((t) => (
            <button key={t.id} type="button" role="radio" aria-checked={s.theme === t.id} className={s.theme === t.id ? "rd-is-on" : ""} onClick={() => settings.setTheme(t.id)}>
              <strong>{t.label}</strong>
              <small>{t.hint}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="rd-setting">
        <p className="rd-setting__label">
          <label htmlFor="text-size">Text size</label>
          <output>
            {s.textSize + 1} of {TEXT_STEPS}
          </output>
        </p>
        <div className="rd-stepper">
          <button type="button" className="rd-icon-btn" onClick={() => settings.setTextSize(s.textSize - 1)} disabled={s.textSize === 0} aria-label="Smaller text">
            <IconMinus />
          </button>
          <input id="text-size" type="range" min={0} max={TEXT_STEPS - 1} step={1} value={s.textSize} onChange={(e) => settings.setTextSize(Number(e.target.value))} />
          <button type="button" className="rd-icon-btn" onClick={() => settings.setTextSize(s.textSize + 1)} disabled={s.textSize === TEXT_STEPS - 1} aria-label="Larger text">
            <IconPlus />
          </button>
        </div>
      </div>

      <div className="rd-setting">
        <p className="rd-setting__label">Reading</p>
        <div className="rd-seg" role="radiogroup" aria-label="How pages turn">
          {MODES.map((m) => (
            <button key={m.id} type="button" role="radio" aria-checked={s.mode === m.id} className={s.mode === m.id ? "rd-is-on" : ""} onClick={() => settings.setMode(m.id)}>
              {m.icon}
              <strong>{m.label}</strong>
              <small>{m.hint}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="rd-setting">
        <p className="rd-setting__label">
          Daily goal <output>{r.goal} pages</output>
        </p>
        <div className="rd-seg rd-seg--tight" role="radiogroup" aria-label="Pages to read each day">
          {GOALS.map((g) => (
            <button key={g} type="button" role="radio" aria-checked={r.goal === g} className={r.goal === g ? "rd-is-on" : ""} onClick={() => reading.setGoal(g)}>
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="rd-setting">
        <label className="rd-switch">
          <input type="checkbox" checked={s.motion} onChange={(e) => settings.setMotion(e.target.checked)} />
          <span>Animate page turns</span>
        </label>
      </div>

      <p className="rd-about">
        {total} pages are open so far. Your place, bookmarks and reading progress are saved on this device only. Keys: arrows turn a page, G opens the contents, B bookmarks, plus and minus change the text size.
      </p>
      <a className="rd-link rd-link--solo" href={THEORY_GAMBIT_GAMES} target="_blank" rel="noopener noreferrer">
        <IconExternal /> Play the games on Theory Gambit
      </a>
    </Sheet>
  );
}
