'use client';

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import {UserMenu} from "@/components/students/user_menu"
export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className=" container shadow mx-auto rounded-b-3xl bg-white">
            <div className="flex items-center justify-between px-20 py-1">
                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <Image src="/images/Logo.png" alt="Logo" width={60} height={60} />
                </Link>

                {/* Menu */}
                <ul className="flex items-center gap-4">
                    {[
                        ["/", "Trang chủ"],
                        ["/danhsachdetai", "Danh sách đề tài"],
                        ["/detaicuatoi", "Đề tài của tôi"],
                    ].map(([href, label]) => {
                        const isActive =
                            pathname === href ||
                            (href !== "/" && pathname.startsWith(href));

                        return (
                            <li key={label}>
                                <Link
                                    href={href}
                                    className={`px-3 py-1 text-sm rounded transition ${
                                        isActive
                                            ? "bg-blue-950 text-white font-semibold"
                                            : "text-black hover:text-white hover:bg-blue-950"
                                    }`}
                                >
                                    {label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
                <div className="flex items-center gap-4"></div>
                <div className="flex items-center gap-4">

                    <UserMenu />
                </div>
            </div>
        </nav>
    );
}
