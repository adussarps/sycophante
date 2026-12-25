import { type Html, Markdown, MarkdownParser } from "@effect/ui/html"
import text from "../../../enquetes/08-parti-des-fusilles/analyses/01-des-tracts-aux-fusilles.md?raw"
import names from "../../../enquetes/08-parti-des-fusilles/analyses/02-les-48-du-22-octobre.md?raw"
import ivry from "../../../enquetes/08-parti-des-fusilles/analyses/03-ivry.md?raw"
import { STATUS_SHORT_LABELS } from "../framework/sourceResolver.ts"
import { buildPieceHash } from "../framework/supportBadge.ts"
import { BORDEREAU_ENTRIES } from "../generated/archiveMirrors.ts"
import { IvryBurials, IvryRegister } from "./ivry-register.ts"
import "../styles/fusilles-inquiry.css"

const records = BORDEREAU_ENTRIES.filter((r) => r.dossier === "08-parti-des-fusilles")
const parseArticle = (markdown: string) => MarkdownParser.parseMarkdown(
  markdown.replaceAll(/\.\.\/\.\.\/\.\.\/archives\/pieces\/(FUS-\d+)\.md/g, (_, id: string) => buildPieceHash(id))
)
const firstSection = text.indexOf("\n## ")
const introduction = parseArticle(text.slice(0, firstSection))
const article = parseArticle(text.slice(firstSection))
const study = parseArticle(ivry)
const concordance = parseArticle(names)

const renderArticle = <M>(h: Html.H<M>, content: ReturnType<typeof parseArticle>) =>
  Markdown.view(h, content, {
    views: {
      Table: (h, table, head, rows) =>
        h.div.class("fusilles-table").attrs({ tabindex: "0" }).children(
          Markdown.defaultViews.Table(h, table, head, rows)
        )
    }
  })

export const FusillesInquiry = <M>(h: Html.H<M>) =>
  h.article.class("wrap", "reading-wrap", "fusilles").children(
    h.div.class("fusilles-label").children("Dossier 08 · Résistance et mémoire · Enquête en cours"),
    renderArticle(h, introduction),
    IvryBurials(h, {}),
    h.details.class("ivry-study").children(
      h.summary.children("Ivry · Les 57 parcours et l’enquête sur le registre de 1941"),
      IvryRegister(h, {}),
      renderArticle(h, study)
    ),
    renderArticle(h, article),
    h.details.class("fusilles-names").children(
      h.summary.children("Comparer les 48 noms du 22 octobre 1941"),
      renderArticle(h, concordance)
    ),
    h.details.class("fusilles-sources").children(
      h.summary.children(`Les ${records.length} fiches de l’enquête`),
      ...records.map((r) => h.a.attrs({ href: buildPieceHash(r.id) }).children(
        h.span.children(`${r.id} · ${STATUS_SHORT_LABELS[r.statut]}`), r.title
      ))
    )
  )
