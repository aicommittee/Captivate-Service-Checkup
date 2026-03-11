"use client";

import Link from "next/link";
import { CaptivateGradient } from "@/components/CaptivateGradient";
import { StatusBadge } from "@/components/StatusBadge";
import { MOCK_TUNEUP, type SystemStatus } from "@/lib/mock-data";

function ReportHeader() {
  const t = MOCK_TUNEUP;
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      {/* Navy bar with company info */}
      <div className="bg-navy px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">CAPTIVATE, INC.</h1>
          <p className="text-gold text-xs font-semibold tracking-wider mt-0.5 italic">
            Elevated Home Technology
          </p>
        </div>
        <CaptivateGradient size={52} />
      </div>

      {/* Contact strip */}
      <div className="bg-navy-light/90 px-6 py-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/70">
        <span>Austin: 512.997.9001</span>
        <span>Boerne: 830.537.3410</span>
        <span>service@captivatetx.com</span>
      </div>

      {/* Report title */}
      <div className="px-6 py-5 border-b border-slate-100">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">SYSTEM TUNE-UP REPORT</h2>
        <p className="text-cap-red font-medium text-sm mt-1">Comprehensive Home Technology Health Check</p>
      </div>

      {/* Project info grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y divide-slate-100">
        {[
          { label: "Project Name", value: t.projectName },
          { label: "Site Location", value: `${t.siteAddress}, ${t.siteCity}, ${t.siteState} ${t.siteZip}` },
          {
            label: "Date of Tune-Up",
            value: new Date(t.tuneUpDate).toLocaleDateString("en-US", {
              month: "2-digit",
              day: "2-digit",
              year: "numeric",
            }),
          },
          { label: "Previous Tune-Up", value: t.previousTuneUpDate || "N/A" },
          { label: "Service Technician", value: t.technicianName },
          { label: "Work Order #", value: t.workOrder },
        ].map((item) => (
          <div key={item.label} className="px-4 py-3">
            <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              {item.label}
            </div>
            <div className="text-sm font-semibold text-slate-800 mt-0.5">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <h3 className="font-bold text-slate-900 mb-2">About This Report</h3>
      <p className="text-sm text-slate-600 leading-relaxed">
        Thank you for choosing <strong>CAPTIVATE, INC.</strong> This report summarizes the complete health
        check of your home technology systems. Each system is rated:{" "}
        <span className="inline-flex items-center gap-1">
          <StatusBadge status="pass" compact />
        </span>{" "}
        (no action needed),{" "}
        <span className="inline-flex items-center gap-1">
          <StatusBadge status="caution" compact />
        </span>{" "}
        (monitor or schedule service), or{" "}
        <span className="inline-flex items-center gap-1">
          <StatusBadge status="fail" compact />
        </span>{" "}
        (requires immediate attention). The full technician checklist follows the client summary.
      </p>
    </div>
  );
}

function FindingsTable({ status, findings }: { status: SystemStatus; findings: typeof MOCK_TUNEUP.findings }) {
  const filtered = findings.filter((f) => f.status === status);
  if (filtered.length === 0) return null;

  const config: Record<SystemStatus, { title: string; icon: string; headerBg: string; borderColor: string }> = {
    fail: {
      title: "FAILED — Requires Immediate Attention",
      icon: "!",
      headerBg: "bg-cap-red",
      borderColor: "border-cap-red/20",
    },
    caution: {
      title: "CAUTION — Monitor or Schedule Service",
      icon: "!",
      headerBg: "bg-gold",
      borderColor: "border-gold/30",
    },
    pass: {
      title: "PASSED — No Action Required",
      icon: "check",
      headerBg: "bg-cap-green",
      borderColor: "border-cap-green/20",
    },
  };

  const c = config[status];

  return (
    <div className={`bg-white rounded-xl border ${c.borderColor} overflow-hidden`}>
      <div className={`${c.headerBg} px-5 py-3`}>
        <h3 className={`font-bold text-sm ${status === "caution" ? "text-navy" : "text-white"}`}>
          {c.title}
        </h3>
      </div>

      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-navy text-white text-left text-xs font-semibold uppercase tracking-wider">
              <th className="px-5 py-2.5 w-40">System</th>
              <th className="px-5 py-2.5">What We Found</th>
              <th className="px-5 py-2.5">Recommendation</th>
              <th className="px-5 py-2.5 w-24">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((f, i) => (
              <tr key={i} className="hover:bg-slate-50">
                <td className="px-5 py-3 font-medium text-slate-800">{f.system}</td>
                <td className="px-5 py-3 text-slate-600">{f.finding}</td>
                <td className="px-5 py-3 text-slate-600">{f.recommendation}</td>
                <td className="px-5 py-3">
                  <StatusBadge status={f.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="sm:hidden divide-y divide-slate-100">
        {filtered.map((f, i) => (
          <div key={i} className="px-4 py-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-sm text-slate-800">{f.system}</span>
              <StatusBadge status={f.status} compact />
            </div>
            <p className="text-xs text-slate-600 mb-1">
              <strong>Found:</strong> {f.finding}
            </p>
            <p className="text-xs text-slate-500">
              <strong>Rec:</strong> {f.recommendation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ServicesTable() {
  const t = MOCK_TUNEUP;
  const subtotal = t.services.reduce((sum, s) => sum + s.cost, 0);

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden print-break">
      <div className="px-5 py-4 border-b border-slate-100">
        <h3 className="font-bold text-lg text-slate-900">Recommended Services & Estimate</h3>
      </div>

      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-navy text-white text-left text-xs font-semibold uppercase tracking-wider">
              <th className="px-5 py-2.5">Service Description</th>
              <th className="px-5 py-2.5 w-24">Status</th>
              <th className="px-5 py-2.5 w-28">Est. Cost</th>
              <th className="px-5 py-2.5 w-24">Priority</th>
              <th className="px-5 py-2.5 w-28">Approval</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {t.services.map((s, i) => (
              <tr key={i} className="hover:bg-slate-50">
                <td className="px-5 py-3 text-slate-700">{s.description}</td>
                <td className="px-5 py-3">
                  <StatusBadge status={s.status} compact />
                </td>
                <td className="px-5 py-3 font-semibold text-slate-800">
                  ${s.cost.toLocaleString()}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`text-xs font-semibold uppercase ${
                      s.priority === "urgent" ? "text-cap-red" : "text-slate-500"
                    }`}
                  >
                    {s.priority === "urgent" ? "URGENT" : s.priority.toUpperCase()}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex gap-3 text-xs">
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input type="checkbox" className="rounded border-slate-300" />
                      <span className="text-slate-500">Approved</span>
                    </label>
                  </div>
                </td>
              </tr>
            ))}
            <tr className="bg-slate-50 font-bold">
              <td className="px-5 py-3 text-slate-900">ESTIMATE SUBTOTAL</td>
              <td></td>
              <td className="px-5 py-3 text-slate-900">${subtotal.toLocaleString()}.00</td>
              <td colSpan={2}></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="sm:hidden divide-y divide-slate-100">
        {t.services.map((s, i) => (
          <div key={i} className="px-4 py-3">
            <p className="text-sm text-slate-700 mb-2">{s.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <StatusBadge status={s.status} compact />
                <span
                  className={`text-[10px] font-semibold uppercase ${
                    s.priority === "urgent" ? "text-cap-red" : "text-slate-400"
                  }`}
                >
                  {s.priority === "urgent" ? "URGENT" : s.priority}
                </span>
              </div>
              <span className="font-bold text-slate-800">${s.cost.toLocaleString()}</span>
            </div>
          </div>
        ))}
        <div className="px-4 py-3 bg-slate-50 flex items-center justify-between">
          <span className="font-bold text-slate-900">ESTIMATE SUBTOTAL</span>
          <span className="font-bold text-slate-900">${subtotal.toLocaleString()}.00</span>
        </div>
      </div>
    </div>
  );
}

function TechNotes() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <h3 className="font-bold text-lg text-slate-900 mb-3">Technician Notes</h3>
      <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-600 leading-relaxed italic">
        {MOCK_TUNEUP.techNotes}
      </div>
    </div>
  );
}

function SignOff() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <h3 className="font-bold text-lg text-slate-900 mb-5">Authorization & Sign-Off</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <div className="border-b border-slate-300 pb-8 mb-1"></div>
          <p className="text-xs text-slate-400">Client Name (Print)</p>
        </div>
        <div>
          <div className="border-b border-slate-300 pb-8 mb-1"></div>
          <p className="text-xs text-slate-400">Client Signature</p>
        </div>
        <div>
          <div className="border-b border-slate-300 pb-8 mb-1"></div>
          <p className="text-xs text-slate-400">Date</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
        <div>
          <div className="border-b border-slate-300 pb-1 mb-1">
            <span className="text-sm text-slate-700">{MOCK_TUNEUP.technicianName}</span>
          </div>
          <p className="text-xs text-slate-400">Technician Name</p>
        </div>
        <div>
          <div className="border-b border-slate-300 pb-8 mb-1"></div>
          <p className="text-xs text-slate-400">Technician Signature</p>
        </div>
        <div>
          <div className="border-b border-slate-300 pb-8 mb-1"></div>
          <p className="text-xs text-slate-400">Next Scheduled Service Date</p>
        </div>
      </div>
    </div>
  );
}

function Disclaimer() {
  return (
    <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 sm:p-6">
      <h3 className="font-bold text-sm text-slate-700 mb-2">Disclaimer</h3>
      <p className="text-xs text-slate-500 leading-relaxed italic">
        This inspection is based on a visual and functional assessment of accessible system components
        performed on the date noted above. It does not guarantee detection of concealed or intermittent
        faults. CAPTIVATE, INC. is not liable for issues not evident at the time of inspection.
        Recommendations are provided to help maintain the performance, reliability, and longevity of your
        home technology investment.
      </p>
    </div>
  );
}

function ReportFooter() {
  return (
    <div className="text-center text-xs text-slate-400 py-4 border-t border-slate-200">
      CAPTIVATE, INC. | captivatetx.com | Security TX Lic# B13742 | Fire TX Lic# 2128802
    </div>
  );
}

export default function ReportPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Toolbar (no-print) */}
      <div className="no-print sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to Dashboard
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-navy-light transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
              </svg>
              Print / PDF
            </button>
            <button className="inline-flex items-center gap-1.5 bg-cap-red text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-cap-red-light transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
              Send to Client
            </button>
          </div>
        </div>
      </div>

      {/* Report Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-4 sm:space-y-5">
        <ReportHeader />
        <AboutSection />

        {/* System Health Summary */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">System Health Summary</h2>
          <div className="space-y-4">
            <FindingsTable status="fail" findings={MOCK_TUNEUP.findings} />
            <FindingsTable status="caution" findings={MOCK_TUNEUP.findings} />
            <FindingsTable status="pass" findings={MOCK_TUNEUP.findings} />
          </div>
        </div>

        <ServicesTable />
        <TechNotes />
        <SignOff />
        <Disclaimer />
        <ReportFooter />
      </div>
    </div>
  );
}
