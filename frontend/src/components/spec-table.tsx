import { Download } from 'lucide-react'

export interface SpecRow {
  id?: string
  label: string
  value: string
  highlight: boolean
}

export function SpecTable({
  rows,
  download,
}: {
  rows: SpecRow[]
  download?: { label: string; href: string }
}) {
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-50px_rgba(11,26,46,0.5)]">
        <table className="w-full text-left text-sm">
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.id || index}
                className={
                  row.highlight
                    ? 'bg-teal/5'
                    : index % 2 === 1
                      ? 'bg-slate-50/70'
                      : 'bg-white'
                }
              >
                <th
                  scope="row"
                  className="w-1/2 border-b border-slate-100 px-5 py-4 align-top font-semibold text-slate-500 sm:px-7"
                >
                  {row.label}
                </th>
                <td className="border-b border-slate-100 px-5 py-4 align-top font-bold text-navy sm:px-7">
                  {row.highlight && <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-teal align-middle" />}
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {download?.label && download?.href && (
        <a
          href={download.href}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-bold text-navy transition hover:border-teal hover:text-teal"
        >
          <Download className="h-4 w-4" />
          {download.label}
        </a>
      )}
    </div>
  )
}
