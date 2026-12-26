
'use client';

import Link from "next/link";
import { useEffect, useState } from "react";

function formatDate(date) {
    if (!date) return "—";
    return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(date));
}

export default function Dashboard() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadContacts = async () => {
            try {
                const response = await fetch("/api/admin/contact");
                const result = await response.json();
                if (!response.ok) throw new Error(result.error || result.message || "Could not load enquiries.");
                setContacts(Array.isArray(result.contacts) ? result.contacts : []);
            } catch (loadError) {
                setError(loadError.message || "Could not load enquiries.");
            } finally {
                setLoading(false);
            }
        };

        loadContacts();
    }, []);

    const latestContact = contacts[0];

    return (
        <div className="space-y-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#bf684d]">CONTROL ROOM</p>
                    <h1 className="text-2xl font-semibold tracking-[-0.03em] sm:text-[30px]">Overview</h1>
                    <p className="mt-2 text-sm text-[#777772]">A clear view of the conversations coming in.</p>
                </div>
                <Link href="/admin/contact" className="inline-flex w-fit items-center gap-3 rounded-md bg-[#242421] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3a3a35]">
                    View enquiries <span aria-hidden="true">-&gt;</span>
                </Link>
            </div>

            {error && <div role="status" className="border border-[#edc9bd] bg-[#fff8f5] px-4 py-3 text-sm text-[#9b4935]">Enquiry data is unavailable: {error}</div>}

            <section aria-label="Enquiry summary" className="grid gap-px overflow-hidden border border-[#e5e5e2] bg-[#e5e5e2] sm:grid-cols-2 xl:grid-cols-3">
                <article className="min-h-36 bg-white p-5 sm:p-6">
                    <p className="text-xs text-[#777772]">Total enquiries</p>
                    <p className="mt-5 text-3xl font-semibold tabular-nums tracking-[-0.04em]">{loading ? "—" : contacts.length}</p>
                    <p className="mt-1 text-xs text-[#999992]">All submitted contact forms</p>
                </article>
                <article className="min-h-36 bg-white p-5 sm:p-6">
                    <p className="text-xs text-[#777772]">Latest submission</p>
                    <p className="mt-5 text-2xl font-semibold tracking-[-0.03em]">{loading ? "—" : formatDate(latestContact?.createdAt)}</p>
                    <p className="mt-1 text-xs text-[#999992]">Most recent message received</p>
                </article>
                <article className="min-h-36 bg-white p-5 sm:col-span-2 sm:p-6 xl:col-span-1">
                    <p className="text-xs text-[#777772]">Form channels</p>
                    <div className="mt-5 flex items-baseline gap-2">
                        <p className="text-3xl font-semibold tabular-nums tracking-[-0.04em]">{loading ? "—" : new Set(contacts.map((contact) => contact.formSource).filter(Boolean)).size}</p>
                        <span className="text-sm text-[#777772]">active sources</span>
                    </div>
                    <p className="mt-1 text-xs text-[#999992]">Footer and contact page</p>
                </article>
            </section>

            <section className="border border-[#e5e5e2] bg-white">
                <div className="flex items-center justify-between gap-3 border-b border-[#ececea] px-5 py-4 sm:px-6">
                    <div>
                        <h2 className="text-sm font-semibold">Recent enquiries</h2>
                        <p className="mt-1 text-xs text-[#888881]">The latest messages from your visitors</p>
                    </div>
                    <Link href="/admin/contact" className="shrink-0 text-xs font-medium text-[#a6533b] hover:text-[#793923]">All enquiries <span aria-hidden="true">-&gt;</span></Link>
                </div>
                {loading ? (
                    <p className="px-5 py-8 text-sm text-[#888881] sm:px-6">Loading recent enquiries...</p>
                ) : contacts.length === 0 ? (
                    <p className="px-5 py-8 text-sm text-[#888881] sm:px-6">No enquiries have been submitted yet.</p>
                ) : (
                    <ul className="divide-y divide-[#ececea]">
                        {contacts.slice(0, 5).map((contact) => (
                            <li key={contact._id} className="flex min-w-0 items-start justify-between gap-4 px-5 py-4 sm:items-center sm:px-6">
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium">{contact.name}</p>
                                    <p className="mt-1 truncate text-xs text-[#888881]">{contact.email}</p>
                                    <p className="mt-2 line-clamp-1 text-xs text-[#5f5f59] sm:hidden">{contact.message}</p>
                                </div>
                                <div className="shrink-0 text-right">
                                    <p className="text-xs text-[#686862]">{formatDate(contact.createdAt)}</p>
                                    <p className="mt-1 hidden max-w-xs truncate text-xs text-[#999992] sm:block">{contact.message}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    )
}