import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { AnalysisReport } from '../types/analysis'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'

interface FinancialChartsProps {
  report: AnalysisReport
}

export function FinancialCharts({ report }: FinancialChartsProps) {
  const [chartTab, setChartTab] = useState<'financials' | 'eps' | 'price'>('financials')
  const [tableTab, setTableTab] = useState<'annual' | 'quarterly' | 'ratios'>('annual')

  const annualChartData = useMemo(() => {
    const { years, rows } = report.historical.annual
    const revRow = rows.find((r) => /sales|revenue|total income|mark-up/i.test(r.label)) || rows[0]
    const profitRow = rows.find((r) => /profit after tax|net profit/i.test(r.label))
    const epsRow = rows.find((r) => /eps/i.test(r.label))

    return [...years].reverse().map((yr, idx) => {
      const origIdx = years.length - 1 - idx
      const rev = revRow?.values[origIdx] ?? null
      const prof = profitRow?.values[origIdx] ?? null
      const eps = epsRow?.values[origIdx] ?? null
      return {
        year: `FY ${yr}`,
        revenueB: rev != null ? Number((rev / 1_000_000).toFixed(2)) : null,
        profitB: prof != null ? Number((prof / 1_000_000).toFixed(2)) : null,
        eps: eps != null ? Number(eps.toFixed(2)) : null,
      }
    })
  }, [report.historical.annual])

  const priceChartData = useMemo(() => {
    return report.historical.timeseriesEod.map((p) => ({
      date: new Date(p.t).toLocaleDateString('en-PK', {
        month: 'short',
        day: 'numeric',
        year: '2-digit',
        timeZone: 'Asia/Karachi',
      }),
      price: Number(p.price.toFixed(2)),
    }))
  }, [report.historical.timeseriesEod])

  const activeCols =
    tableTab === 'annual'
      ? report.historical.annual.years
      : tableTab === 'quarterly'
        ? report.historical.quarterly.periods
        : report.historical.ratios.years

  const activeRows =
    tableTab === 'annual'
      ? report.historical.annual.rows
      : tableTab === 'quarterly'
        ? report.historical.quarterly.rows
        : report.historical.ratios.rows

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Historical Financial & Market Performance</CardTitle>
            <CardDescription>
              {chartTab === 'financials' && 'Annual top-line income and net profit (PKR Billions)'}
              {chartTab === 'eps' && 'Annual Earnings Per Share progression (PKR)'}
              {chartTab === 'price' && '1-Year PSX closing share price trend (PKR)'}
            </CardDescription>
          </div>
          <div className="inline-flex rounded-lg border border-line bg-[#f7f9fc] p-1">
            {[
              ['financials', 'Revenue & Profit'],
              ['eps', 'EPS Trend'],
              ['price', 'Share Price (1Y)'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setChartTab(key as 'financials' | 'eps' | 'price')}
                className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                  chartTab === key ? 'bg-ink text-white' : 'text-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </CardHeader>

        <CardContent>
          <div className="h-72 w-full">
            {chartTab === 'financials' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={annualChartData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: '#526078', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#526078', fontSize: 12 }} axisLine={false} tickLine={false} unit="B" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '10px',
                      border: '1px solid #dce4ed',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="revenueB" name="Revenue / Income (PKR B)" fill="#14233a" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="profitB" name="Net Profit (PKR B)" fill="#087766" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}

            {chartTab === 'eps' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={annualChartData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: '#526078', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#526078', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '10px',
                      border: '1px solid #dce4ed',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="eps" name="EPS (PKR)" fill="#087766" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}

            {chartTab === 'price' && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={priceChartData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis
                    dataKey="date"
                    minTickGap={35}
                    tick={{ fill: '#526078', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={['auto', 'auto']}
                    tick={{ fill: '#526078', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '10px',
                      border: '1px solid #dce4ed',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="price"
                    name="Close Price (PKR)"
                    stroke="#087766"
                    strokeWidth={2}
                    fill="#087766"
                    fillOpacity={0.14}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>PSX Reported Financial Tables</CardTitle>
            <CardDescription>
              {tableTab === 'ratios'
                ? 'Margins, EPS growth, and valuation multiples from PSX'
                : report.historical.unitNote}
            </CardDescription>
          </div>
          <div className="inline-flex rounded-lg border border-line bg-[#f7f9fc] p-1">
            {[
              ['annual', 'Annual'],
              ['quarterly', 'Quarterly'],
              ['ratios', 'Ratios'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTableTab(key as 'annual' | 'quarterly' | 'ratios')}
                className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                  tableTab === key ? 'bg-ink text-white' : 'text-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            {activeRows.length ? (
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-xs uppercase text-muted">
                    <th className="py-2.5 pr-4">Line Item</th>
                    {activeCols.map((c) => (
                      <th key={c} className="py-2.5 pl-4 text-right">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activeRows.map((row) => (
                    <tr key={row.label} className="border-b border-[#edf2f7] last:border-none">
                      <td className="py-2.5 pr-4 font-semibold text-ink">{row.label}</td>
                      {row.values.map((val, i) => (
                        <td
                          key={i}
                          className={`py-2.5 pl-4 text-right font-medium ${
                            (val ?? 0) < 0 ? 'text-[#a23c35]' : 'text-ink'
                          }`}
                        >
                          {val == null
                            ? '—'
                            : tableTab === 'ratios' || /eps/i.test(row.label)
                              ? val.toLocaleString('en-PK', {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })
                              : Math.round(val).toLocaleString('en-PK')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="py-4 text-sm text-muted">No rows reported on PSX for this period.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
