
'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideBar() {
    const pathname = usePathname();
    const navLinks = [
        { label: "Overview", href: "/admin/dashboard", number: "01" },
        { label: "Enquiries", href: "/admin/contact", number: "02" },
        { label: "Blog Create", href: "/admin/blog/create", number: "03" },
        { label: "Blog List", href: "/admin/blog/list", number: "04" },
    ];

    return (
        <aside className="border-b border-[#e5e5e2] bg-white lg:min-h-screen lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
            <div className="flex h-18 items-center gap-3 px-5 lg:h-22">
                <div className="grid size-9 place-items-center rounded-md bg-[#242421] text-sm font-semibold text-white">O</div>
                <div>
                    <p className="text-sm font-semibold tracking-[0.04em]">Office</p>
                    <p className="mt-0.5 text-[11px] text-[#777772]">STUDIO ADMIN</p>
                </div>
            </div>
            <nav aria-label="Admin navigation" className="overflow-x-auto px-3 pb-3 lg:px-4 lg:pb-0">
                <p className="hidden px-3 pb-3 pt-5 text-[10px] font-semibold tracking-[0.16em] text-[#92928c] lg:block">WORKSPACE</p>
                <ul className="flex min-w-max gap-1 lg:min-w-0 lg:flex-col">
                {navLinks.map((link, index) => (
                    <li key={link.href} className="flex">
                        <Link
                            href={link.href}
                            aria-current={pathname === link.href ? "page" : undefined}
                            className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors lg:w-full ${pathname === link.href ? "bg-[#f1f0ec] font-medium text-[#20201e]" : "text-[#696963] hover:bg-[#f7f7f5] hover:text-[#20201e]"}`}
                        >
                            <span className={`text-[10px] tabular-nums ${pathname === link.href ? "text-[#c2694d]" : "text-[#a1a19a]"}`}>{link.number}</span>
                            {link.label}
                        </Link>
                    </li>
                ))}
                </ul>
            </nav>
            <div className="mt-auto hidden px-7 pb-7 pt-8 lg:block">
                <div className="border-t border-[#ececea] pt-4 text-xs text-[#888881]">Management console</div>
            </div>
        </aside>
    )
}