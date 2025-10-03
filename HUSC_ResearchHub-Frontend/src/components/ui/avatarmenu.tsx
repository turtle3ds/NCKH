"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

export type MenuItem =
    | { type: "link"; label: string; href: string }
    | { type: "action"; label: string; onClick: () => void; danger?: boolean };

type Props = {
    name: string;
    email?: string;
    avatarUrl: string;           // /public/... hoặc URL tuyệt đối
    items: MenuItem[];           // các mục trong menu
    className?: string;          // để thêm style ngoài nếu cần
};

export default function AvatarMenu({ name, email, avatarUrl, items, className }: Props) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // đóng khi click ra ngoài
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        window.addEventListener("click", onClick);
        return () => window.removeEventListener("click", onClick);
    }, []);

    // đóng khi nhấn Esc
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    return (
        <div ref={ref} className={`relative ${className ?? ""}`}>
            <button
                aria-label="User menu"
                aria-haspopup="menu"
                aria-expanded={open}
                onClick={(e) => {
                    e.stopPropagation();
                    setOpen((s) => !s);
                }}
                className="flex w-10 h-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-white/70"
            >
                <Image
                    src={avatarUrl}
                    alt={`${name} avatar`}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover border-2 border-white"
                />
            </button>

            <div
                role="menu"
                className={`absolute right-0 mt-2 w-56 origin-top-right rounded-xl bg-white shadow-lg ring-1 ring-black/5 transition
        ${open ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"}`}
            >
                <div className="px-4 py-3 border-b">
                    <p className="text-sm font-medium text-gray-900">{name}</p>
                    {email && <p className="text-xs text-gray-500 truncate">{email}</p>}
                </div>

                <div className="py-1">
                    {items.map((it, idx) =>
                        it.type === "link" ? (
                            <Link
                                key={idx}
                                href={it.href}
                                role="menuitem"
                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                {it.label}
                            </Link>
                        ) : (
                            <button
                                key={idx}
                                role="menuitem"
                                onClick={() => {
                                    it.onClick?.();
                                    setOpen(false);
                                }}
                                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                                    it.danger ? "text-red-600 hover:bg-red-50" : "text-gray-700"
                                }`}
                            >
                                {it.label}
                            </button>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}
