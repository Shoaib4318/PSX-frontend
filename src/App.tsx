import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Coins,
  ExternalLink,
  FileText,
  Info,
  LayoutGrid,
  Loader2,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  X,
} from 'lucide-react'
import { FinancialCharts } from './components/FinancialCharts'
import type {
  AnalysisDimension,
  AnalysisJobResponse,
  AnalysisReport,
  PsxSymbolOption,
  SnapshotIndicator,
} from './types/analysis'

const EXAMPLE_SYMBOLS = ['UBL', 'HBL', 'MEBL', 'SYS']

const HOW_IT_WORKS = [
  ['1', 'Search for a Company'],
  ['2', 'AI Analyzes Financial Reports'],
  ['3', 'Discover Strengths and Risks'],
  ['4', 'Understand Overall Company Health'],
] as const

const REPORT_TABS = [
  ['Overview', LayoutGrid],
  ['Financial Trends', TrendingUp],
  ['Evidence', FileText],
  ['Analyst Verdict', Sparkles],
] as const

type ReportTab = (typeof REPORT_TABS)[number][0]

const panel = 'rounded-2xl border border-line bg-white shadow-[0_2px_5px_#14233a06]'

const DIM_ICONS: Record<string, typeof Activity> = {
  business_performance: TrendingUp,
  profitability_analysis: Coins,
  cash_flow_analysis: Activity,
  debt_liquidity: Wallet,
  earnings_quality: LayoutGrid,
  accounting_audit: Shield,
  management_assessment: Users,
  final_assessment: Sparkles,
}

function PsxAnalyzerLogo() {
  return (
    <svg
      viewBox="0 0 52 54"
      className="size-10 shrink-0 sm:size-11"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="psx-shield-grad" x1="6" y1="4" x2="42" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#69f0d2" />
          <stop offset="100%" stopColor="#139a82" />
        </linearGradient>
        <linearGradient id="psx-bar-grad" x1="24" y1="22" x2="24" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5ae5c6" />
          <stop offset="100%" stopColor="#128a74" />
        </linearGradient>
      </defs>
      {/* Shield outline */}
      <path
        d="M24 4L7 11V23C7 34.6 14.3 45 24 49C33.7 45 41 34.6 41 23V11L24 4Z"
        stroke="url(#psx-shield-grad)"
        strokeWidth="3.2"
        strokeLinejoin="round"
        fill="#0d2236"
        fillOpacity="0.65"
      />
      {/* 4 ascending bars inside shield */}
      <rect x="13" y="32" width="4" height="7" rx="1.2" fill="url(#psx-bar-grad)" />
      <rect x="19" y="29" width="4" height="11" rx="1.2" fill="url(#psx-bar-grad)" />
      <rect x="25" y="26" width="4" height="15" rx="1.2" fill="url(#psx-bar-grad)" />
      <rect x="31" y="22" width="4" height="17" rx="1.2" fill="url(#psx-bar-grad)" />
      {/* Rising zigzag arrow breaking out top-right */}
      <path
        d="M11 26L19 19L25 22L39 10"
        stroke="#69f5d7"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M32 9L43 7L40 18L32 9Z" fill="#69f5d7" />
    </svg>
  )
}

function HeroArt() {
  return (
    <svg
      viewBox="0 0 670 310"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[55%] md:block"
      aria-hidden="true"
    >
      <defs>
        <pattern id="market-grid" width="43" height="34" patternUnits="userSpaceOnUse">
          <path d="M43 0H0v34" fill="none" stroke="#6089a2" strokeOpacity=".23" />
        </pattern>
        <linearGradient id="market-fade">
          <stop stopColor="#000" />
          <stop offset=".36" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <linearGradient id="market-area" x2="0" y2="1">
          <stop stopColor="#38ba9e" stopOpacity=".28" />
          <stop offset="1" stopColor="#38ba9e" stopOpacity="0" />
        </linearGradient>
        <mask id="market-mask">
          <rect width="670" height="310" fill="url(#market-fade)" />
        </mask>
      </defs>
      <g mask="url(#market-mask)">
        <rect width="670" height="310" fill="url(#market-grid)" />
        {[212, 190, 203, 170, 185, 147, 162, 144, 112, 122, 95, 105, 70, 80, 43].map((y, i) => (
          <g
            key={i}
            opacity=".55"
            fill={i % 3 === 2 ? '#7c9eb4' : '#31a894'}
            stroke={i % 3 === 2 ? '#7c9eb4' : '#31a894'}
          >
            <path d={`M${126 + i * 35} ${y - 18}v51`} />
            <rect x={120 + i * 35} y={y} width="12" height={12 + (i % 4) * 4} rx="2" />
          </g>
        ))}
        <path
          d="M0 270 80 245 130 252 177 223 221 231 273 191 313 202 369 159 410 172 457 131 502 143 551 98 591 110 645 62 670 69V310H0Z"
          fill="url(#market-area)"
        />
        <path
          d="M0 270 80 245 130 252 177 223 221 231 273 191 313 202 369 159 410 172 457 131 502 143 551 98 591 110 645 62 670 69"
          fill="none"
          stroke="#55d6b6"
          strokeWidth="2"
          opacity=".72"
        />
        <circle cx="551" cy="98" r="5" fill="#64e4c5" stroke="#213c4c" strokeWidth="2" />
        <circle cx="645" cy="62" r="5" fill="#64e4c5" stroke="#213c4c" strokeWidth="2" />
      </g>
    </svg>
  )
}

function formatIndicatorValue(ind: SnapshotIndicator, val: number | null): string {
  if (val == null || !Number.isFinite(val)) return 'Insufficient data'
  if (ind.unit === 'pkr_per_share') {
    return `PKR ${val.toFixed(2)}`
  }
  const abs = Math.abs(val)
  const sign = val < 0 ? '-' : ''
  if (abs >= 1_000_000_000) return `${sign}${(abs / 1_000_000_000).toFixed(2)}T`
  if (abs >= 1_000_000) return `${sign}${(abs / 1_000_000).toFixed(1)}B`
  if (abs >= 1_000) return `${sign}${(abs / 1_000).toFixed(1)}M`
  return `${sign}${abs.toFixed(0)}K`
}

function formatThousandsCompact(val: number | null | undefined): string {
  if (val == null || !Number.isFinite(val)) return '—'
  const abs = Math.abs(val)
  const sign = val < 0 ? '-' : ''
  if (abs >= 1_000_000_000) return `${sign}PKR ${(abs / 1_000_000_000).toFixed(2)}T`
  if (abs >= 1_000_000) return `${sign}PKR ${(abs / 1_000_000).toFixed(2)}B`
  if (abs >= 1_000) return `${sign}PKR ${(abs / 1_000).toFixed(1)}M`
  return `${sign}PKR ${abs.toFixed(0)}K`
}

function formatVolume(val: number | null | undefined): string {
  if (val == null || !Number.isFinite(val)) return '—'
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(2)}M`
  if (val >= 1_000) return `${(val / 1_000).toFixed(1)}K`
  return String(Math.round(val))
}

function getInitialSymbol(): string {
  const sym = new URLSearchParams(window.location.search).get('symbol')?.trim().toUpperCase()
  return sym && /^[A-Z0-9._-]+$/.test(sym) ? sym : 'UBL'
}

export default function App() {
  const [symbols, setSymbols] = useState<PsxSymbolOption[]>([])
  const [query, setQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const [tab, setTab] = useState<ReportTab>('Overview')
  const [selectedDim, setSelectedDim] = useState<AnalysisDimension | null>(null)

  const [activeJob, setActiveJob] = useState<AnalysisJobResponse | null>(null)
  const [report, setReport] = useState<AnalysisReport | null>(null)
  const [jobError, setJobError] = useState<string | null>(null)

  const [aiOpen, setAiOpen] = useState(false)
  const [aiInput, setAiInput] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiMessages, setAiMessages] = useState<
    { role: 'user' | 'assistant'; content: string; model?: string | null; sources?: string[] }[]
  >([])

  const dialog = useRef<HTMLDialogElement>(null)
  const aiDialog = useRef<HTMLDialogElement>(null)
  const reportSection = useRef<HTMLElement>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const pollTimer = useRef<number | null>(null)

  useEffect(() => {
    fetch('/api/companies/search')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.symbols)) setSymbols(data.symbols)
      })
      .catch(() => {})
  }, [])

  const stopPolling = useCallback(() => {
    if (pollTimer.current !== null) {
      window.clearTimeout(pollTimer.current)
      pollTimer.current = null
    }
  }, [])

  const analyzeSymbol = useCallback(
    async (rawSymbol: string, force = false, scroll = false) => {
      const sym = rawSymbol.trim().toUpperCase()
      if (!sym) return

      stopPolling()
      setSearching(false)
      setQuery('')
      setJobError(null)
      setTab('Overview')
      setAiMessages([])
      setAiOpen(false)

      const url = new URL(window.location.href)
      url.searchParams.set('symbol', sym)
      window.history.replaceState({}, '', url.toString())

      if (scroll) {
        reportSection.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }

      try {
        const res = await fetch('/api/analysis', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ symbol: sym, force }),
        })
        const job: AnalysisJobResponse & { error?: string; detail?: string } = await res.json()
        if (!res.ok) {
          throw new Error(job.error || job.detail || `Could not start analysis for ${sym}`)
        }
        setActiveJob(job)

        const poll = async (jobId: string) => {
          try {
            const jr = await fetch(`/api/analysis/jobs/${encodeURIComponent(jobId)}`)
            const statusData: AnalysisJobResponse & { error?: string; detail?: string } = await jr.json()
            if (!jr.ok) {
              throw new Error(statusData.error || statusData.detail || 'Status check failed')
            }
            setActiveJob(statusData)
            if (statusData.status === 'completed' && statusData.result) {
              setReport(statusData.result)
              setActiveJob(null)
              return
            }
            if (statusData.status === 'failed') {
              setJobError(statusData.error || `Analysis failed for ${sym}`)
              setActiveJob(null)
              return
            }
            pollTimer.current = window.setTimeout(() => void poll(jobId), 450)
          } catch (err) {
            setJobError(err instanceof Error ? err.message : 'Status polling error')
            setActiveJob(null)
          }
        }

        pollTimer.current = window.setTimeout(() => void poll(job.jobId), 200)
      } catch (err) {
        setJobError(err instanceof Error ? err.message : 'Failed to start analysis')
        setActiveJob(null)
      }
    },
    [stopPolling],
  )

  useEffect(() => {
    void analyzeSymbol(getInitialSymbol(), false, false)
    return () => stopPolling()
  }, [analyzeSymbol, stopPolling])

  useEffect(() => {
    if (selectedDim && dialog.current && !dialog.current.open) {
      dialog.current.showModal()
    }
  }, [selectedDim])

  useEffect(() => {
    if (aiOpen && aiDialog.current && !aiDialog.current.open) {
      aiDialog.current.showModal()
    }
  }, [aiOpen])

  async function askAi(questionText: string) {
    const q = questionText.trim()
    if (!q || !report || aiLoading) return
    const nextHistory = [...aiMessages, { role: 'user' as const, content: q }]
    setAiMessages(nextHistory)
    setAiInput('')
    setAiLoading(true)
    try {
      const res = await fetch(`/api/analysis/${encodeURIComponent(report.company.symbol)}/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          history: nextHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.detail || data?.error || 'AI request failed')
      }
      setAiMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.answer,
          model: data.model || data.provider,
          sources: Array.isArray(data.sources) ? data.sources : [],
        },
      ])
    } catch (err) {
      setAiMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: err instanceof Error ? err.message : 'Could not reach AI analyst.',
        },
      ])
    } finally {
      setAiLoading(false)
    }
  }

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return symbols.filter((s) => EXAMPLE_SYMBOLS.includes(s.symbol))
    }
    const exact: PsxSymbolOption[] = []
    const prefix: PsxSymbolOption[] = []
    const contains: PsxSymbolOption[] = []
    for (const s of symbols) {
      const sym = s.symbol.toLowerCase()
      const name = s.name.toLowerCase()
      if (sym === q) exact.push(s)
      else if (sym.startsWith(q)) prefix.push(s)
      else if (sym.includes(q) || name.includes(q)) contains.push(s)
    }
    return [...exact, ...prefix, ...contains].slice(0, 10)
  }, [symbols, query])

  const score = report?.scorecard.overallScore ?? 0
  const badgeTone =
    report?.scorecard.classification === 'Excellent' || report?.scorecard.classification === 'Good'
      ? 'bg-[#e4f6ee] text-[#086452]'
      : report?.scorecard.classification === 'Average'
        ? 'bg-[#f8eddc] text-[#744a17]'
        : 'bg-[#fdeceb] text-[#a23c35]'

  return (
    <>
      <header className="bg-[#101e33] text-white">
        <div className="mx-auto flex min-h-[76px] max-w-[1320px] items-center justify-between gap-4 px-5 py-2 sm:px-9">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              void analyzeSymbol('UBL', false, true)
            }}
            className="inline-flex min-h-11 items-center gap-3"
          >
            <PsxAnalyzerLogo />
            <div className="leading-none">
              <div className="font-display text-xl font-extrabold tracking-[0.02em] text-white sm:text-2xl">
                PSX ANALYZER
              </div>
              <div className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#78e9c8] uppercase sm:text-[11px]">
                Know the Company Before You Invest
              </div>
            </div>
          </a>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-full border border-[#395163] bg-[#1c3445] px-3 py-1.5 text-xs font-bold text-[#b7f6e6]">
              <span className="size-1.5 rounded-full bg-[#71e9c5]" />
              Live PSX Data
            </div>
            {report && (
              <button
                type="button"
                disabled={activeJob !== null}
                onClick={() => void analyzeSymbol(report.company.symbol, true, false)}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[#395163] bg-[#182c42] px-3 py-1 text-xs font-bold text-[#e0edf7] hover:bg-[#233f5e] disabled:opacity-50"
              >
                <RefreshCw className="size-3.5" />
                Refresh
              </button>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="relative isolate bg-[radial-gradient(ellipse_at_87%_25%,#12394a_0%,#142a40_36%,#101e33_75%)] text-white">
          <HeroArt />
          <div className="relative mx-auto max-w-[1320px] px-5 pt-9 pb-8 sm:px-9 sm:pt-11 sm:pb-10">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold tracking-[.12em] text-[#85ebce] uppercase">
              <Sparkles className="size-4" /> Fundamental research
            </div>
            <h1 className="max-w-[700px] font-display text-[36px] leading-[1.09] font-extrabold tracking-[-.04em] sm:text-[52px]">
              Know the Financial Health{' '}
              <span className="text-[#78e9c8]">Behind Every Stock.</span>
            </h1>
            <p className="mt-3 max-w-[590px] text-base leading-relaxed text-[#c9d8e8]">
              AI-powered fundamental analysis of Pakistan Stock Exchange companies. Discover financial strengths, identify hidden risks, and understand the real financial condition of businesses.
            </p>

            <div
              className="relative mt-5 max-w-[575px]"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setSearching(false)
              }}
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (matches.length && query.trim()) void analyzeSymbol(matches[0].symbol, false, true)
                  else if (query.trim()) void analyzeSymbol(query, false, true)
                  else {
                    setSearching(true)
                    searchInput.current?.focus()
                  }
                }}
                className="flex items-center gap-2 rounded-xl bg-white p-1.5 pl-3.5 text-ink shadow-lg"
              >
                <span className="text-muted">
                  <Search className="size-[19px]" />
                </span>
                <input
                  ref={searchInput}
                  aria-label="Company name or symbol"
                  aria-expanded={searching}
                  aria-controls={searching ? 'company-results' : undefined}
                  role="combobox"
                  autoComplete="off"
                  className="min-h-11 min-w-0 flex-1 rounded-md px-1 text-sm placeholder:text-muted focus:outline-none"
                  placeholder="Search by stock symbol or company name (e.g. UBL, HBL, MEBL, SYS)"
                  value={query}
                  onFocus={() => setSearching(true)}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setSearching(true)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setSearching(false)
                    if (e.key === 'ArrowDown') {
                      e.preventDefault()
                      document.querySelector<HTMLButtonElement>('#company-results button')?.focus()
                    }
                  }}
                />
                <button
                  type="submit"
                  className="flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-[#77e6c4] px-3 text-sm font-extrabold text-[#102d31] hover:bg-[#a0f3da] sm:px-4"
                >
                  Analyze <ArrowRight className="size-[17px]" />
                </button>
              </form>

              {searching && (
                <div
                  id="company-results"
                  className="absolute z-20 mt-2 max-h-72 w-full overflow-y-auto rounded-xl border border-line bg-white p-1 text-ink shadow-xl"
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      searchInput.current?.focus()
                      setSearching(false)
                    }
                  }}
                >
                  {matches.length ? (
                    matches.map((c) => (
                      <button
                        type="button"
                        key={c.symbol}
                        onClick={() => void analyzeSymbol(c.symbol, false, true)}
                        className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-3 text-left text-sm hover:bg-[#e9f7f3]"
                      >
                        <span className="truncate">
                          <strong className="mr-2">{c.symbol}</strong>
                          <span>{c.name}</span>
                        </span>
                        {c.sectorName && (
                          <span className="shrink-0 text-xs text-muted">{c.sectorName}</span>
                        )}
                      </button>
                    ))
                  ) : query.trim() ? (
                    <button
                      type="button"
                      onClick={() => void analyzeSymbol(query, false, true)}
                      className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-left text-sm hover:bg-[#e9f7f3]"
                    >
                      <span>
                        Analyze <strong>{query.trim().toUpperCase()}</strong> on PSX
                      </span>
                      <ArrowRight className="size-4" />
                    </button>
                  ) : (
                    <p className="p-3 text-sm text-muted">Loading PSX symbols…</p>
                  )}
                </div>
              )}
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 text-sm text-[#c9d8e8]">
              <span>Try:</span>
              {EXAMPLE_SYMBOLS.map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => void analyzeSymbol(sym, false, true)}
                  className="group min-h-11 px-0.5 text-xs font-bold"
                >
                  <span
                    className={`rounded-md border px-2.5 py-1 ${
                      report?.company.symbol === sym
                        ? 'border-[#77e6c4] bg-[#77e6c4] text-[#102d31]'
                        : 'border-[#486276] bg-[#233b50] text-[#e0edf7] group-hover:bg-[#385870]'
                    }`}
                  >
                    {sym}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-4 grid gap-2 border-t border-[#264159] pt-4 sm:grid-cols-4">
              {HOW_IT_WORKS.map(([num, label]) => (
                <div key={num} className="flex items-center gap-2.5 text-xs text-[#c9d8e8]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full border border-[#486276] bg-[#1a3147] font-display font-bold text-[#78e9c8]">
                    {num}
                  </span>
                  <span className="font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          ref={reportSection}
          aria-label="Company report"
          className="mx-auto max-w-[1320px] px-5 pt-6 pb-10 sm:px-9"
        >
          {activeJob && (
            <div className={`${panel} mb-5 p-5`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Loader2 className="size-5 animate-spin text-teal" />
                  <div>
                    <div className="font-display text-sm font-extrabold text-ink">
                      Analyzing {activeJob.symbol} · {activeJob.stepLabel}
                    </div>
                    <div className="text-xs text-muted">
                      {activeJob.message} (Job {activeJob.jobId.slice(0, 8)}…)
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-teal">
                  Step {activeJob.stepNumber} / {activeJob.totalSteps}
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#e8eef2]">
                <div
                  className="h-full rounded-full bg-[#159980] transition-all duration-300"
                  style={{ width: `${(activeJob.stepNumber / activeJob.totalSteps) * 100}%` }}
                />
              </div>
            </div>
          )}

          {jobError && (
            <div className="mb-5 rounded-2xl border border-[#f2c6c2] bg-[#fdf2f2] p-5 text-[#8d2d26]">
              <h2 className="font-display text-base font-extrabold">Analysis failed</h2>
              <p className="mt-1 text-sm">{jobError}</p>
            </div>
          )}

          {report && (
            <>
              <div className="mb-4 flex items-center gap-2 text-sm text-muted">
                <span>Company analysis</span>
                <ChevronRight className="size-3.5" />
                <span className="font-bold text-ink">{report.company.symbol}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="grid size-14 shrink-0 place-items-center rounded-xl border border-[#cce7df] bg-[#e6f6f0] text-teal">
                    <Building2 className="size-7" />
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-extrabold tracking-[-.035em] sm:text-[30px]">
                      {report.company.name}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted">
                      <span className="rounded bg-[#e7edf6] px-2 py-0.5 text-xs font-bold text-[#344760]">
                        {report.company.symbol}
                      </span>
                      <span>{report.company.sector}</span>
                      <span aria-hidden="true">·</span>
                      <span>Pakistan Stock Exchange</span>
                      {report.company.price != null && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-bold text-ink">
                            PKR {report.company.price.toFixed(2)}
                          </span>
                          {report.company.changePercent != null && (
                            <span
                              className={`text-xs font-bold ${
                                report.company.changePercent >= 0 ? 'text-teal' : 'text-[#a23c35]'
                              }`}
                            >
                              ({report.company.changePercent >= 0 ? '+' : ''}
                              {report.company.changePercent.toFixed(2)}%)
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAiOpen(true)}
                    title="Click to ask the AI Analyst about this stock"
                    className="flex items-center gap-1.5 rounded-lg border border-[#96d8c1] bg-[#e4f6ee] px-3 py-2 text-xs font-bold text-[#086452] transition-colors hover:bg-[#d1f0e3] sm:text-sm"
                  >
                    <Sparkles className="size-3.5" />
                    {report.aiStatus?.used
                      ? `Ask ${report.aiStatus.provider} AI`
                      : 'Ask AI Analyst'}
                  </button>
                  <div className="flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-muted sm:text-sm">
                    <FileText className="size-4" />
                    {report.company.latestReportingPeriod}
                  </div>
                  <a
                    href={report.company.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-xs font-bold text-teal hover:border-teal sm:text-sm"
                  >
                    PSX Source <ExternalLink className="size-3.5" />
                  </a>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
                {[
                  ['Open', report.company.open != null ? `PKR ${report.company.open.toFixed(2)}` : '—'],
                  [
                    'Day Range',
                    report.company.low != null && report.company.high != null
                      ? `${report.company.low.toFixed(2)} – ${report.company.high.toFixed(2)}`
                      : '—',
                  ],
                  ['Volume', formatVolume(report.company.volume)],
                  ['Market Cap', formatThousandsCompact(report.company.marketCapThousands)],
                  ['P/E (TTM)', report.company.peRatioTTM != null ? `${report.company.peRatioTTM.toFixed(2)}×` : '—'],
                  [
                    '52W Range',
                    report.company.week52Range
                      ? `${report.company.week52Range.low.toFixed(0)} – ${report.company.week52Range.high.toFixed(0)}`
                      : '—',
                  ],
                  [
                    'Free Float',
                    report.company.freeFloatPercent != null
                      ? `${report.company.freeFloatPercent.toFixed(1)}%`
                      : '—',
                  ],
                ].map(([lbl, val]) => (
                  <div key={lbl} className="rounded-xl border border-line bg-white px-3 py-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wide text-muted">{lbl}</div>
                    <div className="mt-0.5 font-display text-sm font-extrabold text-ink">{val}</div>
                  </div>
                ))}
              </div>

              {report.scorecard.auditRiskWarning && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#eed7a1] bg-[#fdf7ea] px-4 py-3 text-sm text-[#744a17]">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                  <span>{report.scorecard.auditRiskWarning}</span>
                </div>
              )}

              <nav
                aria-label="Report views"
                className="mt-4 flex flex-wrap gap-x-3 border-b border-line sm:gap-x-7"
              >
                {REPORT_TABS.map(([label, TabIcon]) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={tab === label}
                    onClick={() => setTab(label)}
                    className={`flex min-h-12 items-center gap-2 border-b-2 px-1 text-sm font-bold ${
                      tab === label
                        ? 'border-teal text-teal'
                        : 'border-transparent text-muted hover:text-ink'
                    }`}
                  >
                    <TabIcon className="size-[17px]" />
                    {label}
                  </button>
                ))}
              </nav>

              {tab === 'Overview' && (
                <>
                  <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(275px,1fr)_2.45fr]">
                    <article className={`${panel} p-5`}>
                      <h3 className="flex items-center gap-2 font-display text-base font-extrabold">
                        <Activity className="size-[17px]" /> Financial health score
                      </h3>
                      <div className="relative mx-auto mt-3 grid h-[126px] w-[152px] place-items-center">
                        <svg viewBox="0 0 160 130" className="absolute inset-0 w-full" aria-hidden="true">
                          <path
                            d="M27 111a63 63 0 1 1 106 0"
                            pathLength="100"
                            fill="none"
                            stroke="#e7eff2"
                            strokeWidth="11"
                            strokeLinecap="round"
                          />
                          <path
                            d="M27 111a63 63 0 1 1 106 0"
                            pathLength="100"
                            fill="none"
                            stroke="#159980"
                            strokeWidth="11"
                            strokeLinecap="round"
                            strokeDasharray={`${score} 100`}
                          />
                        </svg>
                        <div className="relative mt-2 text-center">
                          <div className="font-display text-[43px] leading-none font-extrabold tracking-tight">
                            {report.scorecard.overallScore ?? 'N/A'}
                          </div>
                          <div className="mt-1 text-sm text-muted">out of 100</div>
                        </div>
                      </div>
                      <div className="text-center">
                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${badgeTone}`}>
                          {report.scorecard.classification}
                        </span>
                        <p className="mt-2 text-xs text-muted">
                          {report.scorecard.totalPoints}/{report.scorecard.maxSupportedPoints} pts ·{' '}
                          {report.scorecard.supportedDimensions}/8 dimensions ({report.scorecard.coveragePercent}% coverage)
                        </p>
                      </div>
                    </article>

                    <article className={`${panel} p-5`}>
                      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-1">
                        <h3 className="flex items-center gap-2 font-display text-base font-extrabold">
                          <LayoutGrid className="size-[17px]" /> Financial snapshot
                        </h3>
                        <span className="text-sm text-muted">
                          PKR · Updated {report.company.lastUpdated}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {report.snapshot.map((ind) => {
                          const delta = ind.changePercent
                          return (
                            <button
                              key={ind.key}
                              type="button"
                              onClick={() => setTab('Financial Trends')}
                              className="rounded-xl border border-[#e5ebf2] bg-[#f7f9fc] p-3 text-left hover:border-teal"
                            >
                              <div className="text-sm font-semibold text-muted">{ind.label}</div>
                              <div
                                className={`mt-0.5 font-display font-extrabold tracking-tight ${
                                  ind.available ? 'text-2xl text-ink' : 'text-sm text-[#744a17]'
                                }`}
                              >
                                {formatIndicatorValue(ind, ind.latestValue)}
                              </div>
                              <div
                                className={`mt-1 text-xs font-bold ${
                                  !ind.available || delta == null
                                    ? 'text-muted'
                                    : ind.key === 'total_liabilities'
                                      ? 'text-muted'
                                      : delta >= 0
                                        ? 'text-teal'
                                        : 'text-[#a23c35]'
                                }`}
                              >
                                {ind.available && delta != null ? (
                                  <>
                                    {delta >= 0 ? '↑ +' : '↓ '}
                                    {delta.toFixed(1)}%{' '}
                                    <span className="font-normal text-muted">
                                      vs {ind.previousPeriod}
                                    </span>
                                  </>
                                ) : (
                                  <span className="font-normal text-muted">
                                    {ind.note || 'PDF required'}
                                  </span>
                                )}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </article>
                  </div>

                  <div className="mt-6 mb-3">
                    <h3 className="font-display text-xl font-extrabold tracking-tight">
                      Eight-dimensional financial scorecards
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Eight measures of financial health calculated from live PSX reports. Select a card to inspect supporting evidence.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {report.dimensions.map((dim) => {
                      const DimIcon = DIM_ICONS[dim.key] || Activity
                      return (
                        <button
                          key={dim.key}
                          type="button"
                          onClick={() => setSelectedDim(dim)}
                          className={`${panel} p-4 text-left hover:border-teal`}
                        >
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <span className="grid size-9 place-items-center rounded-lg bg-[#e9f6f1] text-teal">
                              <DimIcon className="size-[17px]" />
                            </span>
                            <span className="font-display text-xl font-extrabold">
                              {dim.score != null ? (
                                <>
                                  {dim.score.toFixed(1)}
                                  <span className="text-sm font-medium text-muted"> / 10</span>
                                </>
                              ) : (
                                <span className="rounded bg-[#fdf7ea] px-2 py-0.5 text-xs font-bold text-[#744a17]">
                                  Insufficient
                                </span>
                              )}
                            </span>
                          </div>
                          <h4 className="font-bold">{dim.name}</h4>
                          <p className="mt-1 text-sm text-muted">{dim.question}</p>
                          <div className="mt-3 h-1.5 rounded-full bg-[#e8eef2]">
                            <div
                              className={`h-full rounded-full ${
                                dim.score == null ? 'bg-[#e5c98b]' : 'bg-[#219e86]'
                              }`}
                              style={{ width: `${(dim.score ?? 0) * 10}%` }}
                            />
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </>
              )}

              {tab === 'Financial Trends' && (
                <div className="mt-5 space-y-5">
                  <FinancialCharts report={report} />

                  <div className="grid gap-4 lg:grid-cols-2">
                    <article className={`${panel} p-5`}>
                      <h3 className="font-display text-base font-extrabold">Corporate Payouts (Dividends & Bonus)</h3>
                      <div className="mt-3 overflow-x-auto">
                        {report.historical.payouts.length ? (
                          <table className="w-full text-left text-xs sm:text-sm">
                            <thead>
                              <tr className="border-b border-line text-xs uppercase text-muted">
                                <th className="py-2 pr-3">Date</th>
                                <th className="py-2 pr-3">Period</th>
                                <th className="py-2">Payout</th>
                              </tr>
                            </thead>
                            <tbody>
                              {report.historical.payouts.slice(0, 6).map((p, idx) => (
                                <tr key={idx} className="border-b border-[#edf2f7] last:border-none">
                                  <td className="py-2 pr-3 text-muted">{p.date}</td>
                                  <td className="py-2 pr-3 font-medium text-ink">{p.financialResults}</td>
                                  <td className="py-2">
                                    <span className="rounded bg-[#e4f6ee] px-2 py-0.5 text-xs font-bold text-[#086452]">
                                      {p.details}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        ) : (
                          <p className="py-3 text-sm text-muted">No recent payout records on PSX.</p>
                        )}
                      </div>
                    </article>

                    <article className={`${panel} p-5`}>
                      <h3 className="font-display text-base font-extrabold">Official PSX Filings</h3>
                      <div className="mt-3 space-y-2">
                        {report.historical.filings.slice(0, 6).map((f, idx) => {
                          const href = f.pdf_url || f.pdfUrl
                          return (
                            <div
                              key={idx}
                              className="flex items-center justify-between gap-3 rounded-lg border border-[#edf2f7] bg-[#f7f9fc] px-3 py-2 text-xs sm:text-sm"
                            >
                              <div className="min-w-0">
                                <div className="truncate font-semibold text-ink">{f.title}</div>
                                <div className="text-xs text-muted">{f.filing_date || f.date || ''}</div>
                              </div>
                              {href && (
                                <a
                                  href={href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex shrink-0 items-center gap-1 rounded bg-white px-2.5 py-1 text-xs font-bold text-teal border border-line hover:border-teal"
                                >
                                  PDF <ExternalLink className="size-3" />
                                </a>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </article>
                  </div>
                </div>
              )}

              {tab === 'Evidence' && (
                <div className="mt-5 space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-[#086452]">
                      What's Going Well?
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Positive findings supported by extracted PSX financial metrics and corporate records.
                    </p>
                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                      {report.strengths.map((s, i) => (
                        <article
                          key={i}
                          className="rounded-2xl border border-[#bde6d5] bg-[#f4fbf8] p-5 shadow-[0_2px_5px_#14233a06]"
                        >
                          <span className="inline-flex items-center gap-1 rounded-md bg-[#dcf3e9] px-2 py-1 text-xs font-bold text-[#086452]">
                            <CheckCircle2 className="size-3.5" /> Strength
                          </span>
                          <h4 className="mt-3 font-bold text-ink">{s.title}</h4>
                          <p className="mt-1 text-sm leading-relaxed text-muted">{s.explanation}</p>
                          <p className="mt-2 text-xs font-semibold text-ink">
                            Figures: {s.supportingFigures} · {s.historicalComparison}
                          </p>
                          <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-muted">
                            <FileText className="size-3.5" /> {s.source}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-extrabold text-[#8d2d26]">
                      What Needs Attention?
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Risks, negative trends, and unverified disclosures flagged during analysis.
                    </p>
                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                      {report.weaknesses.map((w, i) => (
                        <article
                          key={i}
                          className="rounded-2xl border border-[#f2c6c2] bg-[#fdf5f5] p-5 shadow-[0_2px_5px_#14233a06]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md bg-[#f9e1df] px-2 py-1 text-xs font-bold text-[#8d2d26]">
                              {w.severity} Risk
                            </span>
                          </div>
                          <h4 className="mt-3 font-bold text-ink">{w.title}</h4>
                          <p className="mt-1 text-sm leading-relaxed text-muted">{w.explanation}</p>
                          <p className="mt-2 text-xs text-ink">
                            <strong>Why it matters:</strong> {w.whyItMatters}
                          </p>
                          <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-muted">
                            <FileText className="size-3.5" /> {w.source}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>

                  <article className={`${panel} p-5`}>
                    <h3 className="flex items-center gap-2 font-display text-base font-extrabold">
                      <Shield className="size-4 text-teal" /> CA-Style Auditor Assessment
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {report.auditorAssessment}
                    </p>
                  </article>
                </div>
              )}

              {tab === 'Analyst Verdict' && (
                <article className={`${panel} mt-5 max-w-3xl p-5 sm:p-7`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-display text-xl font-extrabold text-teal">
                      <Sparkles className="size-5" /> AI Financial Analyst Verdict
                    </div>
                    <button
                      type="button"
                      onClick={() => setAiOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#96d8c1] bg-[#e4f6ee] px-3 py-1 text-xs font-bold text-[#086452] hover:bg-[#d1f0e3]"
                    >
                      <Sparkles className="size-3.5" />
                      {report.aiStatus?.used
                        ? `Chat with ${report.aiStatus.provider} (${report.aiStatus.model})`
                        : 'Ask AI Analyst'}
                    </button>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold">
                    {report.company.name}: {report.scorecard.classification} ({report.scorecard.overallScore ?? 'N/A'}/100)
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{report.verdict}</p>
                  <div className="mt-4 rounded-xl border border-line bg-[#f7f9fc] p-4 text-sm text-muted">
                    <strong className="text-ink">Auditor & Filing Note: </strong>
                    {report.auditorAssessment}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setAiOpen(true)}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#087766] px-4 text-sm font-bold text-white hover:bg-[#065f52]"
                    >
                      <Sparkles className="size-4" /> Ask AI follow-up question
                    </button>
                    <button
                      type="button"
                      onClick={() => setTab('Evidence')}
                      className="flex min-h-10 items-center gap-2 text-sm font-bold text-teal"
                    >
                      Review the evidence <ArrowRight className="size-[17px]" />
                    </button>
                  </div>
                </article>
              )}

              <footer className="mt-7 flex items-start gap-2 border-t border-line pt-4 text-sm text-muted">
                <Info className="mt-0.5 size-[17px] shrink-0" />
                <p>
                  Live data extracted from Pakistan Stock Exchange Data Portal (dps.psx.com.pk). Scores are computed dynamically across supported dimensions ({report.scorecard.supportedDimensions}/8) and never hardcoded. Not investment advice.
                </p>
              </footer>
            </>
          )}
        </section>
      </main>

      <dialog
        ref={dialog}
        aria-labelledby="dimension-title"
        onClose={() => setSelectedDim(null)}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-line bg-white p-5 text-ink shadow-xl backdrop:bg-[#0f1c33]/60 sm:p-7"
      >
        {selectedDim && (
          <>
            <div className="flex items-center justify-between gap-4">
              <span
                className={`rounded-lg px-3 py-1 text-sm font-bold ${
                  selectedDim.score != null
                    ? 'bg-[#e4f6ee] text-teal'
                    : 'bg-[#fdf7ea] text-[#744a17]'
                }`}
              >
                {selectedDim.score != null
                  ? `${selectedDim.score} / 10 · Live PSX score`
                  : 'Insufficient Evidence'}
              </span>
              <button
                type="button"
                aria-label="Close scorecard"
                onClick={() => dialog.current?.close()}
                className="grid size-11 place-items-center rounded-lg hover:bg-[#edf2f7]"
              >
                <X className="size-5" />
              </button>
            </div>
            <h2 id="dimension-title" className="mt-3 font-display text-2xl font-extrabold">
              {selectedDim.name}
            </h2>
            <p className="mt-1 text-sm text-muted">{selectedDim.evaluated}</p>
            <p className="mt-4 leading-relaxed text-ink">{selectedDim.rationale}</p>

            {selectedDim.supportingFigures.length > 0 && (
              <ul className="mt-4 space-y-1 rounded-xl border border-line bg-[#f7f9fc] p-3 text-xs text-ink">
                {selectedDim.supportingFigures.map((fig, idx) => (
                  <li key={idx}>• {fig}</li>
                ))}
              </ul>
            )}

            {selectedDim.observations.length > 0 && (
              <div className="mt-3 space-y-1 text-xs text-muted">
                <div className="font-bold text-ink">Report observations</div>
                {selectedDim.observations.map((obs, idx) => (
                  <p key={idx}>• {obs}</p>
                ))}
              </div>
            )}

            {(selectedDim.positiveSignals.length > 0 || selectedDim.negativeSignals.length > 0) && (
              <div className="mt-3 space-y-1.5 text-xs">
                {selectedDim.positiveSignals.map((sig, idx) => (
                  <p key={idx} className="font-semibold text-teal">
                    + {sig}
                  </p>
                ))}
                {selectedDim.negativeSignals.map((sig, idx) => (
                  <p key={idx} className="font-semibold text-[#a23c35]">
                    − {sig}
                  </p>
                ))}
              </div>
            )}
          </>
        )}
      </dialog>

      <dialog
        ref={aiDialog}
        aria-labelledby="ai-analyst-title"
        onClose={() => setAiOpen(false)}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-line bg-white p-5 text-ink shadow-2xl backdrop:bg-[#0f1c33]/60 sm:p-6"
      >
        {report && (
          <div className="flex max-h-[82vh] flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
              <div>
                <div className="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
                  <Sparkles className="size-5 text-teal" />
                  <span id="ai-analyst-title">
                    Ask {report.aiStatus?.provider || 'AI'} Analyst · {report.company.symbol}
                  </span>
                </div>
                <p className="text-xs text-muted">
                  Model: {report.aiStatus?.model || 'Local RAG'} · Grounded in live PSX figures & indexed filings
                </p>
              </div>
              <button
                type="button"
                aria-label="Close AI chat"
                onClick={() => aiDialog.current?.close()}
                className="grid size-10 place-items-center rounded-lg hover:bg-[#edf2f7]"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
              {aiMessages.length === 0 && (
                <div className="rounded-xl border border-line bg-[#f7f9fc] p-4 text-sm text-muted">
                  <p className="font-semibold text-ink">
                    Ask any fundamental or CA-style question about {report.company.name} ({report.company.symbol}):
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      `Are ${report.company.symbol}'s profits sustainable?`,
                      `What are the biggest financial risks?`,
                      `How attractive is its P/E and dividend payout?`,
                      `What did the auditor check or flag?`,
                    ].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => void askAi(preset)}
                        className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-teal hover:text-teal"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {aiMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl p-3.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'ml-8 bg-[#101e33] text-white'
                      : 'mr-4 border border-line bg-[#f7f9fc] text-ink'
                  }`}
                >
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-wide opacity-75">
                    {msg.role === 'user' ? 'You' : msg.model || 'AI Analyst'}
                  </div>
                  <div className="whitespace-pre-line">{msg.content}</div>
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2 border-t border-line pt-1.5 text-[11px] text-muted">
                      Sources: {msg.sources.join(' · ')}
                    </div>
                  )}
                </div>
              ))}

              {aiLoading && (
                <div className="flex items-center gap-2 rounded-xl border border-line bg-[#f7f9fc] p-3 text-sm text-muted">
                  <Loader2 className="size-4 animate-spin text-teal" />
                  Analyzing {report.company.symbol} data with {report.aiStatus?.model || 'AI'}…
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                void askAi(aiInput)
              }}
              className="flex items-center gap-2 border-t border-line pt-3"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder={`Ask about ${report.company.symbol} revenue, margins, risks, payouts...`}
                className="min-h-11 flex-1 rounded-lg border border-line bg-[#f7f9fc] px-3 text-sm focus:outline-none"
              />
              <button
                type="submit"
                disabled={aiLoading || !aiInput.trim()}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[#087766] px-4 text-sm font-bold text-white hover:bg-[#065f52] disabled:opacity-50"
              >
                Ask <ArrowRight className="size-4" />
              </button>
            </form>
          </div>
        )}
      </dialog>
    </>
  )
}
