"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    CalendarDays,
    CheckSquare,
    BookOpen,
    MessageSquare,
    Bell,
} from "lucide-react";
import * as React from "react";
import clsx from "clsx";

type Item = {
    label: string;
    href: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const NAV: Item[] = [
    { label: "Tổng quan",      href: "/",               icon: LayoutDashboard },
    { label: "Đề tài của tôi", href: "/detaicuatoi",        icon: BookOpen },
    { label: "Đề tài",         href: "/danhsachdetai",        icon: BookOpen },
    { label: "Tin nhắn",       href: "/tinnhan",      icon: MessageSquare },
    { label: "Thông báo",      href: "/thongbao", icon: Bell },
];

function normalize(p: string) {
    if (!p) return "/";
    if (p !== "/" && p.endsWith("/")) return p.slice(0, -1);
    return p;
}

function isActive(pathname: string, href: string) {
    const p = normalize(pathname);
    const h = normalize(href);
    if (h === "/") return p === "/";          // root chỉ active đúng trang /
    if (p === h) return true;                 // khớp chính xác
    return p.startsWith(h + "/");             // hoặc là nhánh con của nó
}


export default function FacultySidebar({
                                           className,
                                           footer,
                                       }: {
    className?: string;
    /** Optional footer area, e.g. user/avatar button */
    footer?: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <aside
            className={clsx(
                "hidden md:flex w-64 shrink-0 border-r bg-white",
                "sticky top-0 h-screen",
                className
            )}
            aria-label="Faculty sidebar"
        >

        <div className="flex w-full flex-col">
                {/* Header */}
                <div className="px-4 pt-5 pb-4">
          <span className="block text-sm font-semibold text-slate-800">
            Faculty Panel
          </span>
                </div>

                {/* Nav */}
                <nav className="px-2 space-y-1">
                    {NAV.map((item) => {
                        const active = isActive(pathname ?? "", item.href);
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={clsx(
                                    "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm",
                                    "transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                                    active
                                        ? "bg-blue-50 text-blue-700 ring-0 border-l-2 border-blue-600"
                                        : "text-slate-600 hover:bg-slate-100"
                                )}
                            >
                                <Icon
                                    className={clsx(
                                        "h-5 w-5",
                                        active ? "text-blue-700" : "text-slate-500 group-hover:text-slate-700"
                                    )}
                                    aria-hidden="true"
                                />
                                <span className="truncate">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

            </div>
        </aside>
    );
}
