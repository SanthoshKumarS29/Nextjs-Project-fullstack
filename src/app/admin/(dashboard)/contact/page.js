'use client';

import { useEffect, useState } from "react";

export default function ContactList() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchContacts = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch('/api/admin/contact');
                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.error || result.message || 'Failed to fetch enquiries.');
                }

                setContacts(Array.isArray(result.contacts) ? result.contacts : []);
            } catch (fetchError) {
                setError(fetchError.message || 'Failed to fetch enquiries.');
            } finally {
                setLoading(false);
            }
        };
        fetchContacts();
    }, []);

    const filteredContacts = contacts.filter((contact) => {
        const query = search.trim().toLowerCase();
        return !query || [contact.name, contact.email, contact.message, contact.formSource]
            .some((value) => value?.toLowerCase().includes(query));
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#bf684d]">INBOX</p>
                    <h1 className="text-2xl font-semibold tracking-[-0.03em] sm:text-[30px]">Enquiries</h1>
                    <p className="mt-2 text-sm text-[#777772]">Contact messages submitted through your site.</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#777772]">
                    <span className="size-2 rounded-full bg-[#c2694d]" aria-hidden="true" />
                    {loading ? "Updating inbox" : `${contacts.length} ${contacts.length === 1 ? "enquiry" : "enquiries"}`}
                </div>
            </div>

            <section className="border border-[#e5e5e2] bg-white">
                <div className="flex flex-col gap-3 border-b border-[#ececea] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                    <div>
                        <h2 className="text-sm font-semibold">All submissions</h2>
                        <p className="mt-1 text-xs text-[#888881]">Search by name, email, message, or source.</p>
                    </div>
                    <label className="flex w-full items-center gap-2 border border-[#deded9] px-3 py-2.5 sm:max-w-xs">
                        <span className="text-xs text-[#999992]" aria-hidden="true">⌕</span>
                        <span className="sr-only">Search enquiries</span>
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search enquiries"
                            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a1a19a]"
                        />
                    </label>
                </div>
                {error ? (
                    <div role="alert" className="px-5 py-8 text-sm text-[#a13e32]">Could not load enquiries: {error}</div>
                ) : loading ? (
                    <div className="px-5 py-8 text-sm text-[#888881]">Loading submissions...</div>
                ) : filteredContacts.length === 0 ? (
                    <div className="px-5 py-12 text-center">
                        <p className="text-sm font-medium">{search ? "No matching enquiries" : "Your inbox is clear"}</p>
                        <p className="mt-1 text-xs text-[#888881]">{search ? "Try another search term." : "New contact submissions will appear here."}</p>
                    </div>
                ) : (
                    <>
                        <div className="divide-y divide-[#ececea] md:hidden">
                            {filteredContacts.map((contact) => (
                                <article key={contact._id} className="space-y-3 p-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="truncate text-sm font-medium">{contact.name}</h3>
                                            <a href={`mailto:${contact.email}`} className="mt-1 block truncate text-xs text-[#777772]">{contact.email}</a>
                                        </div>
                                        <time className="shrink-0 text-right text-[11px] text-[#888881]">
                                            {contact.createdAt ? new Date(contact.createdAt).toLocaleDateString() : "—"}
                                        </time>
                                    </div>
                                    <p className="whitespace-pre-wrap wrap-break-word text-sm leading-6 text-[#55554f]">{contact.message}</p>
                                    <span className="inline-flex border border-[#e5e5e2] px-2 py-1 text-[10px] text-[#686862]">{contact.formSource || "Unknown source"}</span>
                                </article>
                            ))}
                        </div>
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full min-w-190 text-left text-sm">
                                <thead className="bg-[#fafaf8] text-[11px] font-medium uppercase tracking-[0.08em] text-[#82827b]">
                                    <tr>
                                        <th className="px-5 py-3">Contact</th>
                                        <th className="px-5 py-3">Message</th>
                                        <th className="px-5 py-3">Source</th>
                                        <th className="px-5 py-3">Received</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#ececea]">
                                    {filteredContacts.map((contact) => (
                                        <tr key={contact._id} className="align-top transition-colors hover:bg-[#fcfcfa]">
                                            <td className="max-w-55 px-5 py-4">
                                                <p className="truncate font-medium">{contact.name}</p>
                                                <a href={`mailto:${contact.email}`} className="mt-1 block truncate text-xs text-[#777772] hover:text-[#a6533b]">{contact.email}</a>
                                            </td>
                                            <td className="max-w-110 px-5 py-4 text-[#55554f]">
                                                <p className="line-clamp-3 whitespace-pre-wrap leading-5">{contact.message}</p>
                                            </td>
                                            <td className="px-5 py-4 text-xs text-[#686862]">{contact.formSource || "—"}</td>
                                            <td className="whitespace-nowrap px-5 py-4 text-xs text-[#777772]">
                                                {contact.createdAt ? new Date(contact.createdAt).toLocaleDateString() : "—"}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </section>
        </div>
    )
}