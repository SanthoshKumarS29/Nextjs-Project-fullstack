
import { redirect } from "next/navigation";
import { verifyAdminSession } from "../../lib/loginAuth/auth";
import SideBar from "./components/SideBar";
import Header from "./components/Header";


export default async function AdminLayout({ children }) {

    const session = await verifyAdminSession(); // Replace with actual session logic

    if (!session) {
        redirect('/admin/login'); // Redirect to login if not authenticated
    }

    return (
        <div className="min-h-screen bg-[#f5f5f3] text-[#20201e] lg:flex">
            <SideBar />
            <div className="min-w-0 flex-1">
                <Header />
                <main className="mx-auto w-full max-w-360 p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}