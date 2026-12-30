"use client";

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="bg-[#2F80FF] px-5 py-2.5 text-sm font-semibold text-white">
      Print or save as PDF
    </button>
  );
}
