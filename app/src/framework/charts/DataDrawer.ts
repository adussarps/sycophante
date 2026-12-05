import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"

export interface DataTableColumn {
  readonly header: string
  readonly numeric?: boolean
  readonly wrap?: boolean
}

export interface ChartDataTableSpec {
  readonly csvFile?: string | undefined
  readonly csvNote?: string | undefined
  readonly columns: ReadonlyArray<DataTableColumn>
  readonly rows: ReadonlyArray<ReadonlyArray<string>>
}

export const renderDataDrawer = <M>(
  h: Html.H<M>,
  table: ChartDataTableSpec
): View.Content<M, never> =>
  h.details.class("chart-data-drawer").children(
    h.summary.children(
      table.csvFile !== undefined
        ? `Tableau chiffré et fichier source (${table.rows.length} lignes · ${table.csvFile})`
        : `Tableau chiffré détaillé (${table.rows.length} lignes)`
    ),
    h.div.class("chart-data-body").children(
      h.div.class("chart-data-toolbar").children(
        h.span.children(
          table.csvNote ??
            "Données compilées au build depuis le dépôt d'archives."
        ),
        table.csvFile !== undefined &&
          h.a
            .class("chart-csv-link")
            .attrs({
              href: `./archives/series/${table.csvFile}`,
              download: table.csvFile
            })
            .children(`Télécharger ${table.csvFile} ↓`)
      ),
      h.div.class("chart-data-table-wrap").children(
        h.table.class("chart-data-table").children(
          h.thead.children(
            h.tr.children(
              ...table.columns.map((c) =>
                h.th
                  .class(c.numeric && "is-num")
                  .attrs({ scope: "col" })
                  .children(c.header)
              )
            )
          ),
          h.tbody.children(
            ...table.rows.map((r) =>
              h.tr.children(
                ...r.map((cell, idx) => {
                  const col = table.columns[idx]
                  return h.td
                    .class(col?.numeric && "is-num", col?.wrap && "is-wrap")
                    .children(cell)
                })
              )
            )
          )
        )
      )
    )
  )
