import "./styles/charts.css"
import "./styles.css"
import "./styles/reader.css"
import { BrowserHost } from "@effect/ui/html"
import { Effect, Layer } from "effect"
import {
  App,
  parseHashToPieceRoute,
  parseHashToTab
} from "./components/App.ts"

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
      initialPiecePage: pieceRoute?.page ?? null
    },
    rootEl
  )
  Layer.launch(Main).pipe(Effect.runFork)
}
