import "@fontsource-variable/newsreader/opsz.css"
import "@fontsource-variable/newsreader/opsz-italic.css"
import "@fontsource-variable/inter/index.css"
import "@fontsource/ibm-plex-mono/400.css"
import "@fontsource/ibm-plex-mono/500.css"
import "@fontsource/ibm-plex-mono/600.css"
import "./styles/charts.css"
import "./styles.css"
import "./styles/reader.css"
import { BrowserHost } from "@effect/ui/html"
import { Effect, Layer } from "effect"
import {
  App,
  parseHashToPieceRoute,
  parseHashToTab,
  readInitialTheme
} from "./components/App.ts"
import { initGlossaryPopover } from "./framework/glossaire.ts"

const initialTheme = readInitialTheme()
if (typeof document !== "undefined") {
  document.documentElement.dataset.theme = initialTheme
  initGlossaryPopover()
}

const rootEl = document.getElementById("app")
if (rootEl) {
  const pieceRoute = parseHashToPieceRoute(window.location.hash)
  const initialTab =
    pieceRoute !== null ? "dossiers" : parseHashToTab(window.location.hash)
  const Main = BrowserHost.mount(
    App,
    {
      initialTab,
      initialPieceId: pieceRoute?.pieceId ?? null,
      initialPiecePage: pieceRoute?.page ?? null,
      initialTheme
    },
    rootEl
  )
  Layer.launch(Main).pipe(Effect.runFork)
}
