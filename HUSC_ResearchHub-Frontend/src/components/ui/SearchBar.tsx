"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SearchBar({
                                      className,
                                      top = 56, // khoảng cách tới mép trên (px), mặc định ~ h-14 của navbar
                                  }: {
    className?: string;
    top?: number;
}) {
    const router = useRouter();
    const sp = useSearchParams();

    const [ten, setTen] = React.useState(sp.get("ten") ?? "");
    const [gv, setGv] = React.useState(sp.get("gv") ?? "");

    const apply = (e?: React.FormEvent) => {
        e?.preventDefault();
        const params = new URLSearchParams();
        if (ten.trim()) params.set("ten", ten.trim());
        if (gv.trim()) params.set("gv", gv.trim());
        const q = params.toString();
        router.replace(q ? `?${q}` : "?", { scroll: false });
    };

    const clearAll = () => {
        setTen("");
        setGv("");
        router.replace("?", { scroll: false });
    };

    return (
        <Card
            className={`p-4 ${className ?? ""}`}
            style={{ top }} // <-- dính dưới navbar, không nổi
        >
            <h3 className="text-base font-semibold text-[#0b57a8] mb-3">
                Tìm kiếm đề tài
            </h3>

            <form onSubmit={apply} className="space-y-3">
                {/* Tên đề tài */}
                <div className="grid gap-1.5">
                    <label htmlFor="ten" className="text-sm text-gray-700">
                        Tên đề tài
                    </label>
                    <input
                        id="ten"
                        type="text"
                        className="h-10 w-full rounded-md border border-gray-300 px-3 outline-none focus:ring-2 focus:ring-[#0b57a8]"
                        placeholder="Nhập tên đề tài…"
                        value={ten}
                        onChange={(e) => setTen(e.target.value)}
                    />
                </div>

                {/* Tên giảng viên */}
                <div className="grid gap-1.5">
                    <label htmlFor="gv" className="text-sm text-gray-700">
                        Tên giảng viên
                    </label>
                    <input
                        id="gv"
                        type="text"
                        className="h-10 w-full rounded-md border border-gray-300 px-3 outline-none focus:ring-2 focus:ring-[#0b57a8]"
                        placeholder="Nhập tên giảng viên…"
                        value={gv}
                        onChange={(e) => setGv(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-2 pt-1">
                    <Button type="submit" variant="default">Áp dụng</Button>
                    <Button type="button" variant="outline" onClick={clearAll}>
                        Xoá lọc
                    </Button>
                </div>
            </form>
        </Card>
    );
}
