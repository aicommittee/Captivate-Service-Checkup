"use client";

import Link from "next/link";
import AppShell from "@/components/AppShell";
import { StatusDot } from "@/components/StatusBadge";
import { MOCK_TUNEUPS_LIST } from "@/lib/mock-data";

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className={`text-3xl font-bold ${color}`}>{value}</div>
      <div className="text-sm text-slate-500 mt-1">{label}</div>
    </div>
  );
}

export default function Dashboard() {
  const totalTuneUps = MOCK_TUNEUPS_LIST.length;
  const totalFails = MOCK_TUNEUPS_LIST.reduce((sum, t) => sum + t.findings.fail, 0);
  const totalCautions = MOCK_TUNEUPS_LIST.reduce((sum, t) => sum + t.findings.caution, 0);
  const completedCount = MOCK_TUNEUPS_LIST.filter((t) => t.status === "completed").length;

  return (
    <AppShell>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">System Tune-Ups</h1>
          <p className="text-slate-500 mt-1">Manage and review home technology health checks</p>
        </div>
        <Link
          href="/tuneup/new"
          className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-light text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          New Tune-Up
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Tune-Ups" value={totalTuneUps} color="text-navy" />
        <StatCard label="Completed" value={completedCount} color="text-cap-green" />
        <StatCard label="Caution Items" value={totalCautions} color="text-gold" />
        <StatCard label="Failed Items" value={totalFails} color="text-cap-red" />
      </div>

      {/* Recent Tune-Ups */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900">Recent Tune-Ups</h2>
        </div>

        {/* Desktop Table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-navy text-white text-left text-xs font-semibold uppercase tracking-wider">
                <th className="px-5 py-3">Project</th>
                <th className="px-5 py-3">Location</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Technician</th>
                <th className="px-5 py-3">Findings</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_TUNEUPS_LIST.map((tuneup) => (
                <tr key={tuneup.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-slate-900">{tuneup.projectName}</div>
                    <div className="text-xs text-slate-400">{tuneup.id}</div>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">{tuneup.address}</td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {new Date(tuneup.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">{tuneup.technician}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="flex items-center gap-1">
                        <StatusDot status="pass" /> {tuneup.findings.pass}
                      </span>
                      <span className="flex items-center gap-1">
                        <StatusDot status="caution" /> {tuneup.findings.caution}
                      </span>
                      <span className="flex items-center gap-1">
                        <StatusDot status="fail" /> {tuneup.findings.fail}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
                        tuneup.status === "completed"
                          ? "bg-cap-green/10 text-cap-green"
                          : "bg-gold/20 text-gold"
                      }`}
                    >
                      {tuneup.status === "completed" ? "Completed" : "Draft"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <Link
                      href={`/tuneup/${tuneup.id}/report`}
                      className="text-navy hover:text-navy-light text-sm font-medium"
                    >
                      View Report
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden divide-y divide-slate-100">
          {MOCK_TUNEUPS_LIST.map((tuneup) => (
            <Link
              key={tuneup.id}
              href={`/tuneup/${tuneup.id}/report`}
              className="block px-4 py-4 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold text-slate-900">{tuneup.projectName}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{tuneup.id}</div>
                </div>
                <span
                  className={`inline-flex px-2 py-0.5 rounded text-[10px] font-medium ${
                    tuneup.status === "completed"
                      ? "bg-cap-green/10 text-cap-green"
                      : "bg-gold/20 text-gold"
                  }`}
                >
                  {tuneup.status === "completed" ? "Completed" : "Draft"}
                </span>
              </div>
              <div className="text-sm text-slate-500 mt-1">{tuneup.address}</div>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span>{tuneup.technician}</span>
                  <span>
                    {new Date(tuneup.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="flex items-center gap-1">
                    <StatusDot status="pass" /> {tuneup.findings.pass}
                  </span>
                  <span className="flex items-center gap-1">
                    <StatusDot status="caution" /> {tuneup.findings.caution}
                  </span>
                  {tuneup.findings.fail > 0 && (
                    <span className="flex items-center gap-1">
                      <StatusDot status="fail" /> {tuneup.findings.fail}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
