import { settings } from "../services/SettingsStore";
import { MoonIcon, SunIcon } from "../shared/TgIcons";
import { useStore } from "../core/useStore";
import { ChaptersAct } from "./ChaptersAct";
import { Cover } from "./Cover";
import { Finale } from "./Finale";
import { HyperAct } from "./HyperAct";
import { LoopAct } from "./LoopAct";

/** The home page: ordinary vertical scrolling, one section after another. */
export function HomeScreen() {
  useStore(settings);
  const dark = settings.effective() === "dark";
  return (
    <div className="screen home home-page" data-screen="home">
      <button type="button" className="home-theme" onClick={() => settings.toggleTheme()} aria-label={dark ? "Switch to the Bone theme" : "Switch to the Void theme"}>
        {dark ? <SunIcon /> : <MoonIcon />}
      </button>
      <Cover />
      <LoopAct />
      <HyperAct />
      <ChaptersAct />
      <Finale />
    </div>
  );
}
