export interface PsxSymbolOption {
  symbol: string
  name: string
  sectorName: string
  isETF: boolean
  isDebt: boolean
}

export interface SnapshotIndicator {
  key: string
  label: string
  unit: 'thousands_pkr' | 'pkr_per_share'
  latestPeriod: string
  previousPeriod: string
  latestValue: number | null
  previousValue: number | null
  changePercent: number | null
  available: boolean
  note: string | null
}

export interface AnalysisDimension {
  number: number
  key: string
  name: string
  question: string
  score: number | null
  maxScore: number
  sufficientEvidence: boolean
  evaluated: string
  rationale: string
  supportingFigures: string[]
  observations: string[]
  positiveSignals: string[]
  negativeSignals: string[]
}

export interface PositiveFinding {
  title: string
  explanation: string
  supportingFigures: string
  historicalComparison: string
  source: string
}

export interface NegativeFinding {
  title: string
  explanation: string
  supportingFigures: string
  whyItMatters: string
  severity: 'High' | 'Medium' | 'Low'
  source: string
}

export interface FinancialTableRow {
  label: string
  values: (number | null)[]
}

export interface AnalysisReport {
  company: {
    symbol: string
    name: string
    sector: string
    latestReportingPeriod: string
    lastUpdated: string
    fetchedAt: string
    sourceUrl: string
    price: number | null
    change: number | null
    changePercent: number | null
    open: number | null
    high: number | null
    low: number | null
    volume: number | null
    week52Range: { low: number; high: number } | null
    peRatioTTM: number | null
    change1Y: number | null
    changeYTD: number | null
    marketCapThousands: number | null
    freeFloatPercent: number | null
    auditor: string | null
    fiscalYearEnd: string | null
    website: string | null
    keyPeople: { name: string; role: string }[]
    description: string
  }
  aiStatus?: {
    used: boolean
    provider: string | null
    model: string | null
    ragChunksIndexed: number
    pdfExtracted: boolean
  }
  scorecard: {
    overallScore: number | null
    totalPoints: number
    maxSupportedPoints: number
    supportedDimensions: number
    totalDimensions: number
    coveragePercent: number
    classification: 'Excellent' | 'Good' | 'Average' | 'Weak' | 'Poor' | 'Insufficient Data'
    summaryExplanation: string
    auditRiskWarning: string | null
  }
  snapshot: SnapshotIndicator[]
  historical: {
    annual: { years: string[]; rows: FinancialTableRow[] }
    quarterly: { periods: string[]; rows: FinancialTableRow[] }
    ratios: { years: string[]; rows: FinancialTableRow[] }
    unitNote: string
    payouts: { date: string; financialResults: string; details: string; bookClosure: string }[]
    filings: {
      filing_type?: string
      filing_date?: string
      date?: string
      title: string
      pdf_url?: string | null
      pdfUrl?: string | null
    }[]
    timeseriesEod: { t: number; price: number; volume: number }[]
  }
  dimensions: AnalysisDimension[]
  strengths: PositiveFinding[]
  weaknesses: NegativeFinding[]
  auditorAssessment: string
  verdict: string
}

export interface AnalysisJobResponse {
  jobId: string
  symbol: string
  status: 'queued' | 'running' | 'completed' | 'failed'
  step: string
  stepLabel: string
  stepNumber: number
  totalSteps: number
  message: string
  error: string | null
  result: AnalysisReport | null
}
