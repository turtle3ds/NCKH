import type { Metadata } from "next";
import { Inter, Source_Code_Pro } from "next/font/google";
import "@/styles/globals.css";

import Navbar from "@/components/students/navbar";
import { StudentSidebar } from "@/components/students/sidebar"; // hoặc FacultySidebar nếu bạn dùng bản đó
import Footer from "@/components/layout/footer";

const inter = Inter({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const sourceCode = Source_Code_Pro({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
    title: "HUSC ResearchHub",
    description: "Web hỗ trợ đăng ký đề tài nghiên cứu khoa học cho sinh viên - Đại học Khoa học, Huế.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="vi" className={`${inter.variable} ${sourceCode.variable}`}>
        <body className="min-h-screen bg-[#F6FAFD] flex flex-col">
        {/* 1) Thanh ngang trên */}
        <Navbar />

        {/* 2) Vùng nội dung: Sidebar trái + Main phải */}
        <div className="flex flex-1">
            <StudentSidebar />
            <main className="flex-1 p-4 md:p-6">
                {children}
            </main>
        </div>

        {/* 3) Footer dưới cùng */}
        <Footer />
        </body>
        </html>
    );
}
