import { catalog } from "../book/BookCatalog";
import { Router } from "./Router";

export { catalog };
export const BASE = import.meta.env.BASE_URL;
export const router = new Router(BASE);

/** The Theory Gambit games, the sister site. Everything that points at them starts here. */
export const THEORY_GAMBIT = "https://theorygambit.github.io/";
export const THEORY_GAMBIT_GAMES = `${THEORY_GAMBIT}games`;
