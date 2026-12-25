"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

const inputClass =
  "w-full bg-zinc-800 border border-zinc-700 px-4 py-2.5 text-white text-sm focus:border-[#2F80FF] focus:outline-none [color-scheme:dark]";

const EMPTY = { internName: "", designation: "", department: "", startDate: "", endDate: "", issueDate: "" };

const FIELDS = [
  ["internName", "Intern full name", "text"],
  ["designation", "Designation", "text"],
  ["department", "Department", "text"],
  ["startDate", "Start date", "date"],
  ["endDate", "End date", "date"],
  ["issueDate", "Issue date", "date"],
];

async function api(url, method = "GET", body) {
  const res = await fetch(url, {
    method,
    ...(body && { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) window.location.assign("/admin");
  if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data;
}

function SignatureCard({ initialSignature }) {
  const [signature, setSignature] = useState(initialSignature);
  const [message, setMessage] = useState("");

  const upload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setMessage("Saving...");
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Could not read this file."));
        reader.readAsDataURL(file);
      });
      await api("/api/admin/certificates/signature", "PUT", { dataUrl });
      setSignature(dataUrl);
      setMessage("Signature saved. It now appears on every certificate.");
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="mt-6 border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="text-base font-semibold">Signature</h2>
      {signature ? (
        // eslint-disable-next-line @next/next/no-img-element -- data URL from the database
        <img src={signature} alt="Current signature" className="mt-4 h-20 w-full bg-white object-contain p-2" />
      ) : (
        <p className="mt-1 text-sm text-amber-400">No signature yet. Upload it once to add it to every certificate.</p>
      )}
      <label className="mt-4 block cursor-pointer border border-zinc-700 py-2.5 text-center text-sm font-semibold text-zinc-300 focus-within:border-[#2F80FF] hover:text-white">
        {signature ? "Replace signature" : "Upload signature"}
        <input type="file" accept="image/png,image/jpeg" onChange={upload} className="sr-only" />
      </label>
      <p role="status" className="mt-3 text-sm text-zinc-400">
        {message}
      </p>
    </div>
  );
}

export default function CertificatesAdmin({ initialSignature }) {
  const [certificates, setCertificates] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [issued, setIssued] = useState(null);
  const [confirmingId, setConfirmingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const load = useCallback(async () => {
    try {
      setCertificates((await api("/api/admin/certificates")).certificates);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setIssued(null);
    try {
      const { certificate } = await api("/api/admin/certificates", "POST", form);
      setCertificates((prev) => [certificate, ...prev]);
      setIssued(certificate);
      setForm(EMPTY);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const changeStatus = async (id, status) => {
    setUpdatingId(id);
    setError("");
    try {
      const { certificate } = await api(`/api/admin/certificates/${id}`, "PATCH", { status });
      setCertificates((prev) => prev.map((c) => (c.id === id ? certificate : c)));
      setConfirmingId(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const q = query.trim().toLowerCase();
  const visible = q
    ? certificates.filter((c) =>
        [c.internName, c.certificateNo, c.designation, c.department, c.code].some((v) => v.toLowerCase().includes(q))
      )
    : certificates;

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2F80FF]">ScaleDesk HR</p>
            <h1 className="text-lg font-semibold">Internship certificates</h1>
          </div>
          <Link href="/admin" className="text-sm text-zinc-400 hover:text-white">
            ← Admin portal
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1400px] gap-8 px-6 py-8 lg:grid-cols-[360px_1fr]">
        <div>
        <section className="border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="text-base font-semibold">Issue a certificate</h2>
          <p className="mb-5 mt-1 text-sm text-zinc-500">The number and QR code are created automatically.</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            {FIELDS.map(([key, label, type]) => (
              <label key={key} className="block">
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">{label}</span>
                <input
                  required
                  type={type}
                  maxLength={type === "text" ? 80 : undefined}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className={inputClass}
                />
              </label>
            ))}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#2F80FF] py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              {submitting ? "Issuing..." : "Issue certificate"}
            </button>
          </form>
        </section>
        <SignatureCard initialSignature={initialSignature} />
        </div>

        <section>
          <div aria-live="polite">
            {error ? <p className="mb-4 border border-red-900 bg-red-950/40 p-4 text-sm text-red-300">{error}</p> : null}
            {issued ? (
              <p className="mb-4 border border-emerald-900 bg-emerald-950/40 p-4 text-sm text-emerald-300">
                {issued.certificateNo} issued to {issued.internName}.{" "}
                <Link href={`/admin/certificates/${issued.id}`} className="font-semibold underline">
                  Open certificate
                </Link>
              </p>
            ) : null}
          </div>

          <input
            type="search"
            aria-label="Search certificates"
            placeholder="Search by name, number, designation or code"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`${inputClass} mb-4`}
          />

          {visible.length === 0 ? (
            <p className="border border-zinc-800 py-16 text-center text-zinc-500">
              {loading ? "Loading..." : q ? "No certificates match your search." : "No certificates issued yet."}
            </p>
          ) : (
            <ul className="space-y-3">
              {visible.map((c) => (
                <li key={c.id} className="flex flex-wrap items-center justify-between gap-4 border border-zinc-800 bg-zinc-900/50 p-5">
                  <div className="min-w-0">
                    <p className="break-words font-semibold">
                      {c.internName}
                      {c.status === "revoked" ? (
                        <span className="ml-3 border border-red-800 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-400">
                          Revoked
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-1 text-sm text-zinc-400">
                      {c.designation}, {c.department}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      {c.certificateNo} · code {c.code}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    <Link
                      href={`/admin/certificates/${c.id}`}
                      className="border border-[#2F80FF] bg-[#2F80FF]/10 px-3 py-1.5 hover:bg-[#2F80FF]/20"
                    >
                      Open certificate
                    </Link>
                    <a
                      href={`/verify/${c.code}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-zinc-700 px-3 py-1.5 text-zinc-300 hover:text-white"
                    >
                      Verify page
                    </a>
                    {c.status === "revoked" ? (
                      <button
                        type="button"
                        disabled={updatingId === c.id}
                        onClick={() => changeStatus(c.id, "valid")}
                        className="border border-zinc-700 px-3 py-1.5 text-zinc-300 hover:text-white disabled:opacity-50"
                      >
                        Restore
                      </button>
                    ) : confirmingId === c.id ? (
                      <>
                        <button
                          type="button"
                          disabled={updatingId === c.id}
                          onClick={() => changeStatus(c.id, "revoked")}
                          className="border border-red-700 bg-red-950 px-3 py-1.5 text-red-300 disabled:opacity-50"
                        >
                          Confirm revoke
                        </button>
                        <button type="button" onClick={() => setConfirmingId(null)} className="px-2 py-1.5 text-zinc-400">
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmingId(c.id)}
                        className="border border-zinc-700 px-3 py-1.5 text-zinc-400 hover:border-red-700 hover:text-red-300"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
