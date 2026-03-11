"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import { CHECKLIST_SECTIONS, type CheckStatus, type ChecklistSection, type APLocation } from "@/lib/mock-data";

function SectionIcon({ id }: { id: string }) {
  const icons: Record<string, React.ReactNode> = {
    network: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    av: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    control: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
      </svg>
    ),
    lighting: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
    documentation: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    functionality: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };
  return <>{icons[id] || icons.functionality}</>;
}

function TriToggle({
  value,
  onChange,
}: {
  value: CheckStatus;
  onChange: (v: CheckStatus) => void;
}) {
  const options: { label: string; val: CheckStatus; activeClass: string }[] = [
    { label: "Yes", val: "yes", activeClass: "bg-cap-green text-white" },
    { label: "No", val: "no", activeClass: "bg-cap-red text-white" },
    { label: "N/A", val: "na", activeClass: "bg-slate-400 text-white" },
  ];

  return (
    <div className="flex rounded-lg overflow-hidden border border-slate-200">
      {options.map((opt) => (
        <button
          key={opt.val}
          type="button"
          onClick={() => onChange(opt.val)}
          className={`px-3 py-2 text-xs font-semibold min-w-[44px] transition-colors ${
            value === opt.val ? opt.activeClass : "bg-white text-slate-400 hover:bg-slate-50"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function ChecklistSectionCard({
  section,
  expanded,
  onToggle,
  onItemChange,
  onNotesChange,
  onUpdatesChange,
  onAPChange,
  onAddAP,
}: {
  section: ChecklistSection;
  expanded: boolean;
  onToggle: () => void;
  onItemChange: (itemId: string, status: CheckStatus) => void;
  onNotesChange: (notes: string) => void;
  onUpdatesChange: (updates: string) => void;
  onAPChange?: (index: number, field: keyof APLocation, value: string) => void;
  onAddAP?: () => void;
}) {
  const yesCount = section.items.filter((i) => i.status === "yes").length;
  const total = section.items.length;

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-4 py-4 sm:px-5 text-left hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-navy/5 text-navy flex-shrink-0">
          <SectionIcon id={section.id} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-slate-900">{section.title}</div>
          <div className="text-xs text-slate-400 mt-0.5">
            {yesCount}/{total} verified
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-cap-green rounded-full transition-all"
              style={{ width: `${(yesCount / total) * 100}%` }}
            />
          </div>
          <svg
            className={`w-5 h-5 text-slate-400 transition-transform ${expanded ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-slate-100">
          {/* Updates Performed */}
          <div className="px-4 sm:px-5 py-3 border-b border-slate-50">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
              Updates Performed
            </label>
            <textarea
              value={section.updatesPerformed}
              onChange={(e) => onUpdatesChange(e.target.value)}
              placeholder="Describe any updates performed..."
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
              rows={2}
            />
          </div>

          {/* AP Locations (Network section only) */}
          {section.apLocations && onAPChange && onAddAP && (
            <div className="px-4 sm:px-5 py-3 border-b border-slate-50 bg-slate-50/50">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Wireless Access Point Locations & Speeds
              </label>
              {section.apLocations.map((ap, i) => (
                <div key={i} className="flex flex-col sm:flex-row gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Location"
                    value={ap.location}
                    onChange={(e) => onAPChange(i, "location", e.target.value)}
                    className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20"
                  />
                  <input
                    type="text"
                    placeholder="Speed (Mbps)"
                    value={ap.speed}
                    onChange={(e) => onAPChange(i, "speed", e.target.value)}
                    className="w-full sm:w-32 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20"
                  />
                  <input
                    type="text"
                    placeholder="Notes"
                    value={ap.notes}
                    onChange={(e) => onAPChange(i, "notes", e.target.value)}
                    className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={onAddAP}
                className="text-xs text-navy font-medium hover:underline"
              >
                + Add access point
              </button>
            </div>
          )}

          {/* Checklist Items */}
          <div className="divide-y divide-slate-50">
            {section.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 px-4 sm:px-5 py-3"
              >
                <span className="flex-1 text-sm text-slate-700 leading-snug">{item.label}</span>
                <TriToggle value={item.status} onChange={(v) => onItemChange(item.id, v)} />
              </div>
            ))}
          </div>

          {/* Notes */}
          <div className="px-4 sm:px-5 py-3 border-t border-slate-100 bg-slate-50/50">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
              {section.title} Notes
            </label>
            <textarea
              value={section.notes}
              onChange={(e) => onNotesChange(e.target.value)}
              placeholder="Additional observations..."
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
              rows={3}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function NewTuneUp() {
  const [projectName, setProjectName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("TX");
  const [zip, setZip] = useState("");
  const [tuneUpDate, setTuneUpDate] = useState(new Date().toISOString().split("T")[0]);
  const [prevDate, setPrevDate] = useState("");
  const [technician, setTechnician] = useState("");
  const [expandedSection, setExpandedSection] = useState<string | null>("network");
  const [sections, setSections] = useState<ChecklistSection[]>(
    CHECKLIST_SECTIONS.map((s) => ({
      ...s,
      items: s.items.map((i) => ({ ...i, status: "yes" as CheckStatus })),
      updatesPerformed: "",
      notes: "",
      apLocations: s.apLocations ? [{ location: "", speed: "", notes: "" }] : undefined,
    }))
  );

  const handleItemChange = (sectionId: string, itemId: string, status: CheckStatus) => {
    setSections((prev) =>
      prev.map((s) =>
        s.id === sectionId
          ? { ...s, items: s.items.map((i) => (i.id === itemId ? { ...i, status } : i)) }
          : s
      )
    );
  };

  const handleNotesChange = (sectionId: string, notes: string) => {
    setSections((prev) => prev.map((s) => (s.id === sectionId ? { ...s, notes } : s)));
  };

  const handleUpdatesChange = (sectionId: string, updatesPerformed: string) => {
    setSections((prev) => prev.map((s) => (s.id === sectionId ? { ...s, updatesPerformed } : s)));
  };

  const handleAPChange = (sectionId: string, index: number, field: keyof APLocation, value: string) => {
    setSections((prev) =>
      prev.map((s) => {
        if (s.id !== sectionId || !s.apLocations) return s;
        const updated = [...s.apLocations];
        updated[index] = { ...updated[index], [field]: value };
        return { ...s, apLocations: updated };
      })
    );
  };

  const handleAddAP = (sectionId: string) => {
    setSections((prev) =>
      prev.map((s) => {
        if (s.id !== sectionId || !s.apLocations) return s;
        return { ...s, apLocations: [...s.apLocations, { location: "", speed: "", notes: "" }] };
      })
    );
  };

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto pb-24 sm:pb-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">New System Tune-Up</h1>
          <p className="text-slate-500 mt-1 text-sm">Complete the checklist during your on-site visit</p>
        </div>

        {/* Project Info */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 mb-4">
          <h2 className="text-sm font-semibold text-navy uppercase tracking-wider mb-4">
            Project Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-500 mb-1">Project Name</label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. Lubetzky"
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-500 mb-1">Street Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="123 Main St"
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">State</label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Zip</label>
                <input
                  type="text"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Date of Tune-Up</label>
              <input
                type="date"
                value={tuneUpDate}
                onChange={(e) => setTuneUpDate(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Previous Tune-Up</label>
              <input
                type="date"
                value={prevDate}
                onChange={(e) => setPrevDate(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-500 mb-1">Service Technician</label>
              <input
                type="text"
                value={technician}
                onChange={(e) => setTechnician(e.target.value)}
                placeholder="Tech name"
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
              />
            </div>
          </div>
        </div>

        {/* Checklist Sections */}
        <div className="space-y-3">
          {sections.map((section) => (
            <ChecklistSectionCard
              key={section.id}
              section={section}
              expanded={expandedSection === section.id}
              onToggle={() =>
                setExpandedSection((prev) => (prev === section.id ? null : section.id))
              }
              onItemChange={(itemId, status) => handleItemChange(section.id, itemId, status)}
              onNotesChange={(notes) => handleNotesChange(section.id, notes)}
              onUpdatesChange={(updates) => handleUpdatesChange(section.id, updates)}
              onAPChange={
                section.apLocations
                  ? (i, f, v) => handleAPChange(section.id, i, f, v)
                  : undefined
              }
              onAddAP={section.apLocations ? () => handleAddAP(section.id) : undefined}
            />
          ))}
        </div>

        {/* Photos section placeholder */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 mt-3">
          <h2 className="text-sm font-semibold text-navy uppercase tracking-wider mb-3">
            Before / After Pictures
          </h2>
          <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center">
            <svg className="w-10 h-10 text-slate-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            <p className="text-sm text-slate-400">Tap to upload photos from tune-up</p>
            <p className="text-xs text-slate-300 mt-1">Before/after, screenshots, rack photos, etc.</p>
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button
            type="button"
            className="flex-1 bg-slate-100 text-slate-600 hover:bg-slate-200 px-5 py-3 rounded-lg text-sm font-semibold transition-colors"
          >
            Save as Draft
          </button>
          <Link
            href="/tuneup/TU-2025-0031/report"
            className="flex-1 bg-navy hover:bg-navy-light text-white px-5 py-3 rounded-lg text-sm font-semibold transition-colors text-center"
          >
            Generate Report
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
