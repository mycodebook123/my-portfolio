"use client"

import { useState } from "react"
import { FileText, Download, Eye, Calendar, Filter, X, CheckCircle2 } from "lucide-react"

type ReportType = "All" | "PDF" | "CSV" | "Excel"

const reports = [
  { id: 1, name: "Q4 2025 Revenue Report", type: "PDF" as const, date: "Jan 15, 2026", size: "2.4 MB", status: "Ready" },
  { id: 2, name: "User Growth Analytics", type: "CSV" as const, date: "Jan 28, 2026", size: "1.1 MB", status: "Ready" },
  { id: 3, name: "Monthly Active Users - January", type: "Excel" as const, date: "Feb 2, 2026", size: "3.8 MB", status: "Ready" },
  { id: 4, name: "Marketing Campaign Performance", type: "PDF" as const, date: "Feb 5, 2026", size: "4.2 MB", status: "Ready" },
  { id: 5, name: "Customer Churn Analysis", type: "CSV" as const, date: "Feb 8, 2026", size: "890 KB", status: "Ready" },
  { id: 6, name: "API Usage Statistics", type: "PDF" as const, date: "Feb 10, 2026", size: "1.7 MB", status: "Ready" },
  { id: 7, name: "Team Productivity Metrics", type: "Excel" as const, date: "Feb 12, 2026", size: "2.1 MB", status: "Ready" },
  { id: 8, name: "Infrastructure Cost Report", type: "PDF" as const, date: "Feb 15, 2026", size: "5.3 MB", status: "Ready" },
]

const typeColors: Record<string, string> = {
  PDF: "bg-[#ef4444]/10 text-[#ef4444]",
  CSV: "bg-[#2dd4bf]/10 text-[#2dd4bf]",
  Excel: "bg-[#22c55e]/10 text-[#22c55e]",
}

export default function ReportsPage() {
  const [filterType, setFilterType] = useState<ReportType>("All")
  const [showGenerateModal, setShowGenerateModal] = useState(false)
  const [generated, setGenerated] = useState(false)

  const filtered = filterType === "All" ? reports : reports.filter((r) => r.type === filterType)

  const handleGenerate = () => {
    setGenerated(true)
    setTimeout(() => {
      setGenerated(false)
      setShowGenerateModal(false)
    }, 2000)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-mono text-2xl font-bold">Reports</h1>
          <p className="text-sm text-[#71717a]">Generated reports and data exports.</p>
        </div>
        <button
          onClick={() => setShowGenerateModal(true)}
          className="flex items-center gap-2 rounded-lg bg-[#2dd4bf] px-4 py-2 text-sm font-semibold text-[#09090b] transition-opacity hover:opacity-80"
        >
          <FileText className="h-4 w-4" />
          Generate Report
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-[#71717a]" />
        {(["All", "PDF", "CSV", "Excel"] as ReportType[]).map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
              filterType === type
                ? "bg-[#2dd4bf] text-[#09090b]"
                : "bg-[#1c1c1e] text-[#71717a] hover:text-[#fafafa]"
            }`}
          >
            {type}
          </button>
        ))}
        <span className="ml-auto text-xs text-[#71717a]">{filtered.length} reports</span>
      </div>

      {/* Reports Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((report) => (
          <div key={report.id} className="flex flex-col gap-4 rounded-xl border border-[#1c1c1e] bg-[#0f0f11] p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1c1c1e]">
                  <FileText className="h-5 w-5 text-[#71717a]" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-[#fafafa]">{report.name}</span>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${typeColors[report.type]}`}>
                      {report.type}
                    </span>
                    <span className="text-xs text-[#71717a]">{report.size}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-[#71717a]">
                <Calendar className="h-3 w-3" />
                {report.date}
              </div>
              <div className="flex items-center gap-2">
                <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1c1c1e] text-[#71717a] transition-colors hover:text-[#fafafa]" aria-label="View report">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1c1c1e] text-[#71717a] transition-colors hover:text-[#2dd4bf]" aria-label="Download report">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Generate Report Modal */}
      {showGenerateModal && (
        <>
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={() => { setShowGenerateModal(false); setGenerated(false) }} aria-hidden="true" />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-md rounded-2xl border border-[#1c1c1e] bg-[#0f0f11] p-8 shadow-2xl">
              <button
                onClick={() => { setShowGenerateModal(false); setGenerated(false) }}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-[#1c1c1e] text-[#71717a] transition-colors hover:text-[#fafafa]"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              {generated ? (
                <div className="flex flex-col items-center gap-4 py-4 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2dd4bf]/10">
                    <CheckCircle2 className="h-8 w-8 text-[#2dd4bf]" />
                  </div>
                  <h3 className="font-mono text-xl font-bold text-[#fafafa]">Report Generated</h3>
                  <p className="text-sm text-[#71717a]">Your report is ready for download.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-[#2dd4bf]">New Report</p>
                    <h3 className="mt-1 font-mono text-xl font-bold text-[#fafafa]">Generate Report</h3>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="report-name" className="text-sm font-medium text-[#fafafa]">Report Name</label>
                    <input
                      id="report-name"
                      type="text"
                      placeholder="e.g., Monthly Revenue Report"
                      className="rounded-lg border border-[#1c1c1e] bg-[#09090b] px-4 py-2.5 text-sm text-[#fafafa] outline-none transition-colors focus:border-[#2dd4bf]/50 placeholder:text-[#71717a]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="report-type" className="text-sm font-medium text-[#fafafa]">Format</label>
                    <select
                      id="report-type"
                      className="rounded-lg border border-[#1c1c1e] bg-[#09090b] px-4 py-2.5 text-sm text-[#fafafa] outline-none transition-colors focus:border-[#2dd4bf]/50"
                    >
                      <option value="pdf">PDF</option>
                      <option value="csv">CSV</option>
                      <option value="excel">Excel</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="date-range" className="text-sm font-medium text-[#fafafa]">Date Range</label>
                    <select
                      id="date-range"
                      className="rounded-lg border border-[#1c1c1e] bg-[#09090b] px-4 py-2.5 text-sm text-[#fafafa] outline-none transition-colors focus:border-[#2dd4bf]/50"
                    >
                      <option value="7d">Last 7 days</option>
                      <option value="30d">Last 30 days</option>
                      <option value="90d">Last 90 days</option>
                      <option value="1y">Last year</option>
                    </select>
                  </div>
                  <button
                    onClick={handleGenerate}
                    className="flex items-center justify-center gap-2 rounded-lg bg-[#2dd4bf] py-3 text-sm font-semibold text-[#09090b] transition-opacity hover:opacity-80"
                  >
                    <FileText className="h-4 w-4" />
                    Generate
                  </button>
                  <p className="text-center text-xs text-[#71717a]">Portfolio demo only.</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
