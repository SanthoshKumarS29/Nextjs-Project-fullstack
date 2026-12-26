'use client'

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

export default function Header() {
    const router = useRouter();
    const pathname = usePathname();
    const [isSigningOut, setIsSigningOut] = useState(false);
    const titleMap  = {
        "/admin/dashboard": "Dashboard Overview",
        "/admin/contact": "Enquiries",
        "/admin/blog/create": "Blog Create",
    }

    const pageTitle = titleMap[pathname] || "Overview";
    
    const handleLogout = async () => {
        try{
            setIsSigningOut(true);
            const response = await fetch('/api/admin/logout', {
                method: 'POST',
            });
            const result = await response.json();
            if(!response.ok) {
                throw new Error(result.message || 'Logout failed');
            }

            router.push('/admin/login');
            router.refresh();
        }catch(error) {
            console.error("Logout failed:", error);
        } finally {
            setIsSigningOut(false);
        }
    }

    return(
        <header className="flex h-[60px] items-center justify-between border-b border-[#e5e5e2] bg-white px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2 text-sm">
                <span className="hidden text-[#999992] sm:inline">Admin</span>
                <span className="hidden text-[#c5c5bf] sm:inline">/</span>
                <span className="truncate font-medium text-[#282824]">{pageTitle}</span>
            </div>
            <button
                className="shrink-0 rounded-md border border-[#deded9] px-3 py-2 text-xs font-medium text-[#494943] transition-colors hover:border-[#bdbdb6] hover:bg-[#f7f7f5] disabled:cursor-wait disabled:opacity-60"
                onClick={handleLogout}
                disabled={isSigningOut}
            >
                {isSigningOut ? "Signing out..." : "Sign out"}
            </button>
        </header>
    )
}